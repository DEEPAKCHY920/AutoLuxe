import Car from '../models/car.model.js';
import User from '../models/user.model.js';
import mockDB from '../config/mockDB.js';
import { cloudinary, isCloudinaryConfigured } from '../config/cloudinary.js';
import fs from 'fs';

// Helper for image upload to Cloudinary or Local
const uploadImages = async (files) => {
  const urls = [];
  if (!files || files.length === 0) return urls;

  for (const file of files) {
    if (isCloudinaryConfigured) {
      try {
        const result = await cloudinary.uploader.upload(file.path, {
          folder: 'used_cars_marketplace'
        });
        urls.push(result.secure_url);
        // Delete local temp file
        fs.unlinkSync(file.path);
      } catch (err) {
        console.error('Cloudinary upload error:', err);
        // Fallback to serving locally
        urls.push(`/uploads/${file.filename}`);
      }
    } else {
      // Local fallback url path
      urls.push(`/uploads/${file.filename}`);
    }
  }
  return urls;
};

// @desc    Get all cars with filters, pagination, search, sort
// @route   GET /api/cars
// @access  Public
export const getCars = async (req, res) => {
  const {
    company,
    fuelType,
    transmission,
    minPrice,
    maxPrice,
    minYear,
    maxYear,
    maxMileage,
    search,
    sortBy,
    page = 1,
    limit = 9
  } = req.query;

  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);

  try {
    if (global.isDBConnected) {
      let query = { status: 'Available' };

      // Apply Filters
      if (company) query.company = new RegExp(company, 'i');
      if (fuelType) query.fuelType = fuelType;
      if (transmission) query.transmission = transmission;
      
      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice);
        if (maxPrice) query.price.$lte = Number(maxPrice);
      }

      if (minYear || maxYear) {
        query.year = {};
        if (minYear) query.year.$gte = Number(minYear);
        if (maxYear) query.year.$lte = Number(maxYear);
      }

      if (maxMileage) {
        query.mileage = { $lte: Number(maxMileage) };
      }

      if (search) {
        query.$or = [
          { company: new RegExp(search, 'i') },
          { model: new RegExp(search, 'i') },
          { description: new RegExp(search, 'i') }
        ];
      }

      let queryExec = Car.find(query);

      // Sorting
      if (sortBy === 'price_asc') {
        queryExec = queryExec.sort({ price: 1 });
      } else if (sortBy === 'price_desc') {
        queryExec = queryExec.sort({ price: -1 });
      } else if (sortBy === 'newest') {
        queryExec = queryExec.sort({ createdAt: -1 });
      } else {
        queryExec = queryExec.sort({ createdAt: -1 });
      }

      // Pagination
      const total = await Car.countDocuments(query);
      const cars = await queryExec.skip((pageNum - 1) * limitNum).limit(limitNum);

      return res.json({
        success: true,
        cars,
        pagination: {
          total,
          pages: Math.ceil(total / limitNum),
          page: pageNum,
          limit: limitNum
        }
      });
    } else {
      // Mock DB filtering
      let filteredCars = mockDB.cars.filter(car => car.status === 'Available');

      if (company) {
        filteredCars = filteredCars.filter(car => car.company.toLowerCase().includes(company.toLowerCase()));
      }
      if (fuelType) {
        filteredCars = filteredCars.filter(car => car.fuelType === fuelType);
      }
      if (transmission) {
        filteredCars = filteredCars.filter(car => car.transmission === transmission);
      }
      if (minPrice) {
        filteredCars = filteredCars.filter(car => car.price >= Number(minPrice));
      }
      if (maxPrice) {
        filteredCars = filteredCars.filter(car => car.price <= Number(maxPrice));
      }
      if (minYear) {
        filteredCars = filteredCars.filter(car => car.year >= Number(minYear));
      }
      if (maxYear) {
        filteredCars = filteredCars.filter(car => car.year <= Number(maxYear));
      }
      if (maxMileage) {
        filteredCars = filteredCars.filter(car => car.mileage <= Number(maxMileage));
      }
      if (search) {
        const queryTerm = search.toLowerCase();
        filteredCars = filteredCars.filter(car =>
          car.company.toLowerCase().includes(queryTerm) ||
          car.model.toLowerCase().includes(queryTerm) ||
          car.description.toLowerCase().includes(queryTerm)
        );
      }

      // Sorting
      if (sortBy === 'price_asc') {
        filteredCars.sort((a, b) => a.price - b.price);
      } else if (sortBy === 'price_desc') {
        filteredCars.sort((a, b) => b.price - a.price);
      } else {
        filteredCars.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }

      // Pagination
      const total = filteredCars.length;
      const startIndex = (pageNum - 1) * limitNum;
      const paginatedCars = filteredCars.slice(startIndex, startIndex + limitNum);

      return res.json({
        success: true,
        cars: paginatedCars,
        pagination: {
          total,
          pages: Math.ceil(total / limitNum),
          page: pageNum,
          limit: limitNum
        }
      });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Server error retrieving cars' });
  }
};

// @desc    Get all cars for admin (includes sold, no pagination default)
// @route   GET /api/cars/admin
// @access  Private/Admin
export const getAdminCars = async (req, res) => {
  try {
    if (global.isDBConnected) {
      const cars = await Car.find({}).sort({ createdAt: -1 });
      return res.json({ success: true, cars });
    } else {
      return res.json({ success: true, cars: mockDB.cars });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get car details by id
// @route   GET /api/cars/:id
// @access  Public
export const getCarById = async (req, res) => {
  const { id } = req.params;

  try {
    if (global.isDBConnected) {
      const car = await Car.findById(id);
      if (!car) {
        return res.status(404).json({ success: false, message: 'Car not found' });
      }
      return res.json({ success: true, car });
    } else {
      const car = mockDB.cars.find(c => c._id === id);
      if (!car) {
        return res.status(404).json({ success: false, message: 'Car not found' });
      }
      return res.json({ success: true, car });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Add a new car listing
// @route   POST /api/cars
// @access  Private/Admin
export const createCar = async (req, res) => {
  try {
    const carData = req.body;

    // Handle features parsing (might be stringified array)
    if (typeof carData.features === 'string') {
      try {
        carData.features = JSON.parse(carData.features);
      } catch (e) {
        carData.features = carData.features.split(',').map(f => f.trim());
      }
    }

    // Handle image uploads
    const imageUrls = await uploadImages(req.files);
    carData.images = imageUrls.length > 0 ? imageUrls : ['https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800'];

    if (global.isDBConnected) {
      const car = await Car.create(carData);
      return res.status(201).json({ success: true, car });
    } else {
      const newCar = {
        _id: 'car_' + Date.now(),
        ...carData,
        price: Number(carData.price),
        year: Number(carData.year),
        mileage: Number(carData.mileage),
        status: carData.status || 'Available',
        createdAt: new Date(),
        updatedAt: new Date()
      };
      mockDB.cars.push(newCar);
      return res.status(201).json({ success: true, car: newCar });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Server error adding car' });
  }
};

// @desc    Edit a car listing
// @route   PUT /api/cars/:id
// @access  Private/Admin
export const updateCar = async (req, res) => {
  const { id } = req.params;

  try {
    let updateData = req.body;

    if (typeof updateData.features === 'string') {
      try {
        updateData.features = JSON.parse(updateData.features);
      } catch (e) {
        updateData.features = updateData.features.split(',').map(f => f.trim());
      }
    }

    // Handle new uploads if files are attached
    if (req.files && req.files.length > 0) {
      const newImages = await uploadImages(req.files);
      // Append or replace
      if (updateData.keepExistingImages === 'true') {
        const existing = updateData.existingImages ? (Array.isArray(updateData.existingImages) ? updateData.existingImages : [updateData.existingImages]) : [];
        updateData.images = [...existing, ...newImages];
      } else {
        updateData.images = newImages;
      }
    } else if (updateData.existingImages) {
      updateData.images = Array.isArray(updateData.existingImages) ? updateData.existingImages : [updateData.existingImages];
    }

    if (global.isDBConnected) {
      const car = await Car.findByIdAndUpdate(id, updateData, { new: true });
      if (!car) {
        return res.status(404).json({ success: false, message: 'Car not found' });
      }
      return res.json({ success: true, car });
    } else {
      const index = mockDB.cars.findIndex(c => c._id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Car not found' });
      }

      const updatedCar = {
        ...mockDB.cars[index],
        ...updateData,
        price: updateData.price ? Number(updateData.price) : mockDB.cars[index].price,
        year: updateData.year ? Number(updateData.year) : mockDB.cars[index].year,
        mileage: updateData.mileage ? Number(updateData.mileage) : mockDB.cars[index].mileage,
        images: updateData.images || mockDB.cars[index].images,
        updatedAt: new Date()
      };

      mockDB.cars[index] = updatedCar;
      return res.json({ success: true, car: updatedCar });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Server error updating car' });
  }
};

// @desc    Delete a car listing
// @route   DELETE /api/cars/:id
// @access  Private/Admin
export const deleteCar = async (req, res) => {
  const { id } = req.params;

  try {
    if (global.isDBConnected) {
      const car = await Car.findByIdAndDelete(id);
      if (!car) {
        return res.status(404).json({ success: false, message: 'Car not found' });
      }
      return res.json({ success: true, message: 'Car deleted successfully' });
    } else {
      const index = mockDB.cars.findIndex(c => c._id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Car not found' });
      }
      mockDB.cars.splice(index, 1);
      return res.json({ success: true, message: 'Car deleted successfully' });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Server error deleting car' });
  }
};

// @desc    Toggle wishlist item
// @route   POST /api/users/wishlist/:carId
// @access  Private
export const toggleWishlist = async (req, res) => {
  const { carId } = req.params;
  const userId = req.user._id;

  try {
    if (global.isDBConnected) {
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      const index = user.wishlist.indexOf(carId);
      let isAdded = false;

      if (index === -1) {
        user.wishlist.push(carId);
        isAdded = true;
      } else {
        user.wishlist.splice(index, 1);
      }

      await user.save();
      return res.json({ success: true, wishlist: user.wishlist, isAdded });
    } else {
      // Mock DB wishlist update
      const user = mockDB.users.find(u => u._id === userId);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      if (!user.wishlist) user.wishlist = [];

      const index = user.wishlist.indexOf(carId);
      let isAdded = false;

      if (index === -1) {
        user.wishlist.push(carId);
        isAdded = true;
      } else {
        user.wishlist.splice(index, 1);
      }

      return res.json({ success: true, wishlist: user.wishlist, isAdded });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Server error updating wishlist' });
  }
};
