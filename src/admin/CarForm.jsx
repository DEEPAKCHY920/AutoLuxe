import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Upload, X, ArrowLeft, Check, Sparkles } from 'lucide-react';

const CarForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    company: '',
    model: '',
    price: '',
    year: '',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    engine: '',
    mileage: '',
    owner: 'First Owner',
    insurance: 'Comprehensive',
    registrationNumber: '',
    location: '',
    description: '',
    status: 'Available',
  });

  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [imageFiles, setImageFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const availableFeaturesList = [
    'Autopilot', 'Sunroof', 'Leather Seats', 'Heated Seats', 'Apple CarPlay',
    '360 Camera', 'Alloy Wheels', 'Premium Audio', 'AWD', 'LED Headlights'
  ];

  useEffect(() => {
    if (isEdit) {
      const fetchCarData = async () => {
        try {
          const response = await axios.get(`/api/cars/${id}`);
          if (response.data.success) {
            const car = response.data.car;
            setFormData({
              company: car.company,
              model: car.model,
              price: car.price,
              year: car.year,
              fuelType: car.fuelType,
              transmission: car.transmission,
              engine: car.engine || '',
              mileage: car.mileage,
              owner: car.owner,
              insurance: car.insurance,
              registrationNumber: car.registrationNumber,
              location: car.location,
              description: car.description || '',
              status: car.status,
            });
            setSelectedFeatures(car.features || []);
            setExistingImages(car.images || []);
          }
        } catch (err) {
          console.error(err);
          toast.error('Failed to load vehicle details');
        }
      };
      fetchCarData();
    }
  }, [id, isEdit]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFeatureToggle = (feature) => {
    if (selectedFeatures.includes(feature)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
    } else {
      setSelectedFeatures([...selectedFeatures, feature]);
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImageFiles([...imageFiles, ...files]);

    const urls = files.map(file => URL.createObjectURL(file));
    setPreviewUrls([...previewUrls, ...urls]);
  };

  const removePreviewImage = (index) => {
    const updatedFiles = [...imageFiles];
    updatedFiles.splice(index, 1);
    setImageFiles(updatedFiles);

    const updatedUrls = [...previewUrls];
    updatedUrls.splice(index, 1);
    setPreviewUrls(updatedUrls);
  };

  const removeExistingImage = (index) => {
    const updated = [...existingImages];
    updated.splice(index, 1);
    setExistingImages(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const data = new FormData();
    // Append form fields
    Object.entries(formData).forEach(([key, val]) => {
      data.append(key, val);
    });

    // Append features array
    data.append('features', JSON.stringify(selectedFeatures));

    // Append new uploaded images
    imageFiles.forEach(file => {
      data.append('images', file);
    });

    // Handle existing images if editing
    if (isEdit) {
      existingImages.forEach(img => {
        data.append('existingImages', img);
      });
      // Flag to append new uploads to existing images
      data.append('keepExistingImages', 'true');
    }

    try {
      let res;
      if (isEdit) {
        res = await axios.put(`/api/cars/${id}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        res = await axios.post('/api/cars', data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      if (res.data.success) {
        toast.success(isEdit ? 'Listing updated successfully!' : 'Vehicle listed successfully!');
        navigate('/admin/cars');
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to submit listing. Please verify required fields.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto transition-colors duration-300">
      <div className="flex items-center gap-4">
        <Link to="/admin/cars" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-500">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">{isEdit ? 'Edit Car Listing' : 'List New Vehicle'}</h1>
          <p className="text-sm text-gray-500">Provide brand specifications and upload high-resolution images.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Row 1: Brand & Model */}
        <div className="p-6 rounded-3xl bg-white border border-gray-150 dark:bg-slate-900 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-lg font-bold text-gray-905 dark:text-white flex items-center gap-1.5">
            <Sparkles className="h-4.5 w-4.5 text-blue-600" />
            <span>Core Details</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Brand / Company *</label>
              <input
                type="text"
                required
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                placeholder="e.g. Tesla, BMW"
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white outline-none focus:border-blue-500"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Model Name *</label>
              <input
                type="text"
                required
                name="model"
                value={formData.model}
                onChange={handleInputChange}
                placeholder="e.g. Model Y"
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-955 dark:text-white outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Row 2: Specs */}
        <div className="p-6 rounded-3xl bg-white border border-gray-150 dark:bg-slate-900 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-lg font-bold text-gray-905 dark:text-white">Technical Specs</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Price ($) *</label>
              <input
                type="number"
                required
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="Amount in USD"
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white outline-none"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Year *</label>
              <input
                type="number"
                required
                name="year"
                value={formData.year}
                onChange={handleInputChange}
                placeholder="Manufacture Year"
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white outline-none"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Mileage (mi) *</label>
              <input
                type="number"
                required
                name="mileage"
                value={formData.mileage}
                onChange={handleInputChange}
                placeholder="Odometer reading"
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-955 dark:text-white outline-none"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Fuel Type</label>
              <select
                name="fuelType"
                value={formData.fuelType}
                onChange={handleInputChange}
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-955 dark:text-white outline-none"
              >
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Transmission</label>
              <select
                name="transmission"
                value={formData.transmission}
                onChange={handleInputChange}
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-955 dark:text-white outline-none"
              >
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Engine Displacement</label>
              <input
                type="text"
                name="engine"
                value={formData.engine}
                onChange={handleInputChange}
                placeholder="e.g. 2.0L Turbo, Dual Motor"
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-955 dark:text-white outline-none"
              />
            </div>
          </div>
        </div>

        {/* Row 3: Admin Status, Insurance and Registration */}
        <div className="p-6 rounded-3xl bg-white border border-gray-150 dark:bg-slate-900 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-lg font-bold text-gray-905 dark:text-white">Admin & Title Info</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex flex-col">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Owner Index</label>
              <select
                name="owner"
                value={formData.owner}
                onChange={handleInputChange}
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-955 dark:text-white"
              >
                <option value="First Owner">First Owner</option>
                <option value="Second Owner">Second Owner</option>
                <option value="Third Owner">Third Owner</option>
                <option value="More than 3">More than 3</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Insurance Type</label>
              <select
                name="insurance"
                value={formData.insurance}
                onChange={handleInputChange}
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-955 dark:text-white"
              >
                <option value="Comprehensive">Comprehensive</option>
                <option value="Third Party">Third Party</option>
                <option value="Expired">Expired</option>
                <option value="No Insurance">No Insurance</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Registration No *</label>
              <input
                type="text"
                required
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleInputChange}
                placeholder="Plate Number"
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">List Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-955 dark:text-white"
              >
                <option value="Available">Available</option>
                <option value="Sold">Sold</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col mt-4">
            <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Location *</label>
            <input
              type="text"
              required
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="e.g. New York, NY"
              className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white outline-none"
            />
          </div>

          <div className="flex flex-col mt-4">
            <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Vehicle Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="4"
              placeholder="Describe condition, battery pack degradation, servicing logs..."
              className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white outline-none resize-none"
            />
          </div>
        </div>

        {/* Row 4: Features */}
        <div className="p-6 rounded-3xl bg-white border border-gray-150 dark:bg-slate-900 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-lg font-bold text-gray-905 dark:text-white">Luxury & Tech Amenities</h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
            {availableFeaturesList.map((feat) => {
              const active = selectedFeatures.includes(feat);
              return (
                <button
                  type="button"
                  key={feat}
                  onClick={() => handleFeatureToggle(feat)}
                  className={`py-2 px-3 rounded-xl border flex items-center justify-between gap-1 text-xs font-bold transition-all ${
                    active
                      ? 'bg-blue-50 border-blue-300 text-blue-600 dark:bg-slate-850 dark:border-blue-500'
                      : 'border-gray-200 text-gray-650 hover:bg-gray-55 dark:border-slate-800 dark:text-gray-400 dark:hover:bg-slate-850'
                  }`}
                >
                  <span>{feat}</span>
                  {active && <Check className="h-3.5 w-3.5" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 5: Images Upload */}
        <div className="p-6 rounded-3xl bg-white border border-gray-150 dark:bg-slate-900 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-lg font-bold text-gray-905 dark:text-white">Media Files</h3>

          {/* Existing images list if edit */}
          {isEdit && existingImages.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-gray-450 uppercase block">Active Catalog Photos ({existingImages.length})</span>
              <div className="flex flex-wrap gap-4">
                {existingImages.map((img, idx) => (
                  <div key={idx} className="relative h-20 w-28 rounded-xl overflow-hidden bg-gray-50 border dark:border-slate-800 group">
                    <img src={img} alt="active catalog" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeExistingImage(idx)}
                      className="absolute inset-0 bg-red-650/80 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* New files upload area */}
          <div className="flex flex-col">
            <span className="text-xs font-bold text-gray-450 uppercase mb-3 block">Upload New Images</span>
            <div className="border-2 border-dashed border-gray-200 dark:border-slate-800 rounded-3xl p-8 flex flex-col items-center justify-center gap-3 bg-gray-50 dark:bg-slate-950 relative hover:border-blue-500 transition-colors">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <Upload className="h-8 w-8 text-gray-400" />
              <div className="text-center">
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 block mb-1">Click to upload catalog photos</span>
                <span className="text-[10px] text-gray-400">PNG, JPG or JPEG formats accepted up to 5MB</span>
              </div>
            </div>
          </div>

          {/* Uploaded files previews */}
          {previewUrls.length > 0 && (
            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold text-gray-450 uppercase block">Files Queue ({previewUrls.length})</span>
              <div className="flex flex-wrap gap-4">
                {previewUrls.map((url, idx) => (
                  <div key={idx} className="relative h-20 w-28 rounded-xl overflow-hidden bg-gray-55 border dark:border-slate-800 group">
                    <img src={url} alt="upload preview" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removePreviewImage(idx)}
                      className="absolute top-1 right-1 p-1 rounded-full bg-slate-950/75 text-white hover:bg-red-500"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Button submit */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => navigate('/admin/cars')}
            className="w-1/3 py-3.5 rounded-xl border text-sm font-bold text-gray-700 hover:bg-gray-50 dark:border-slate-800 dark:text-gray-300 dark:hover:bg-slate-850"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-colors"
          >
            {submitting ? 'Saving Records...' : isEdit ? 'Update Vehicle' : 'List Vehicle'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CarForm;
