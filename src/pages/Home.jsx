import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Search, Fuel, Shield, Award, Users, MapPin, Zap, ChevronRight, MessageSquare, Star } from 'lucide-react';
import CarCard from '../components/CarCard';
import { CarCardSkeleton } from '../components/LoadingSkeleton';

const Home = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useState({
    company: '',
    fuelType: '',
    minPrice: '',
    maxPrice: '',
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchLatestCars = async () => {
      try {
        const response = await axios.get('/api/cars?limit=3');
        if (response.data.success) {
          setCars(response.data.cars);
        }
      } catch (error) {
        console.error('Error fetching cars:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLatestCars();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = new URLSearchParams(searchParams).toString();
    navigate(`/cars?${query}`);
  };

  const brands = [
    { name: 'Tesla', image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=150' },
    { name: 'BMW', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=150' },
    { name: 'Toyota', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=150' },
    { name: 'Porsche', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=150' },
    { name: 'Ford', image: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&q=80&w=150' },
    { name: 'Audi', image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=150' }
  ];

  const testimonials = [
    {
      name: 'Sarah Connor',
      role: 'Porsche Owner',
      comment: 'The comparison feature helped me verify specs and lock down a perfect deal on a 911 Carrera. Unmatched buyer transparency!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100'
    },
    {
      name: 'David Miller',
      role: 'Tesla Enthusiast',
      comment: 'Highly streamlined user experience. I initiated a message query on a Tesla Model S and the admin team scheduled a test drive in minutes!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100'
    }
  ];

  return (
    <div className="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-slate-900 text-white py-24 sm:py-32">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1920"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl lg:max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-wider mb-6 border border-blue-500/20"
            >
              <Zap className="h-3.5 w-3.5 fill-current" />
              <span>Premium Pre-Owned Vehicles</span>
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl font-extrabold tracking-tight sm:text-6xl mb-6 leading-[1.1]"
            >
              Find Your Perfect <br />
              <span className="text-blue-500">Luxury & Performance</span> Match
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-350 leading-relaxed mb-10"
            >
              Browse our curated collection of clean, verified luxury and sports cars. Complete transparency, secure transactions, and unmatched customer care.
            </motion.p>
          </div>

          {/* Search Filter Widget Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full max-w-5xl rounded-3xl p-6 shadow-2xl bg-white/10 backdrop-blur-md border border-white/10"
          >
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Brand dropdown */}
              <div className="flex flex-col">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Company / Brand</label>
                <input
                  type="text"
                  value={searchParams.company}
                  onChange={(e) => setSearchParams({ ...searchParams, company: e.target.value })}
                  placeholder="e.g. Tesla, BMW"
                  className="px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-700 text-white outline-none focus:border-blue-500 placeholder-slate-500 text-sm"
                />
              </div>

              {/* Fuel Type */}
              <div className="flex flex-col">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Fuel Type</label>
                <select
                  value={searchParams.fuelType}
                  onChange={(e) => setSearchParams({ ...searchParams, fuelType: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-700 text-white outline-none focus:border-blue-500 text-sm"
                >
                  <option value="">All Fuel Types</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>

              {/* Min Price */}
              <div className="flex flex-col">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Min Price ($)</label>
                <input
                  type="number"
                  value={searchParams.minPrice}
                  onChange={(e) => setSearchParams({ ...searchParams, minPrice: e.target.value })}
                  placeholder="No Min"
                  className="px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-700 text-white outline-none focus:border-blue-500 placeholder-slate-500 text-sm"
                />
              </div>

              {/* Max Price */}
              <div className="flex flex-col">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Max Price ($)</label>
                <input
                  type="number"
                  value={searchParams.maxPrice}
                  onChange={(e) => setSearchParams({ ...searchParams, maxPrice: e.target.value })}
                  placeholder="No Max"
                  className="px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-700 text-white outline-none focus:border-blue-500 placeholder-slate-500 text-sm"
                />
              </div>

              {/* Submit CTA */}
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all shadow-lg shadow-blue-600/20"
                >
                  <Search className="h-5 w-5" />
                  <span>Find Cars</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Popular Brands Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-extrabold text-gray-950 dark:text-white mb-8 text-center sm:text-left">
          Explore Popular Brands
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {brands.map((brand, idx) => (
            <Link
              key={idx}
              to={`/cars?company=${brand.name}`}
              className="group p-5 rounded-2xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-600 dark:hover:border-blue-500 flex flex-col items-center gap-4 transition-all duration-300 shadow-sm"
            >
              <div className="h-16 w-16 rounded-full overflow-hidden border border-gray-100 dark:border-slate-850 bg-gray-50 flex items-center justify-center">
                <img src={brand.image} alt={brand.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform" />
              </div>
              <span className="font-semibold text-gray-800 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {brand.name}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Cars Section */}
      <div className="bg-white dark:bg-slate-900 py-16 border-y border-gray-100 dark:border-slate-800 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1.5 block">Handpicked Selections</span>
              <h2 className="text-3xl font-extrabold text-gray-950 dark:text-white">Featured High-Performance Cars</h2>
            </div>
            <Link to="/cars" className="flex items-center gap-1 text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors">
              <span>View All Inventory</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {loading ? (
              [1, 2, 3].map((idx) => <CarCardSkeleton key={idx} />)
            ) : cars.length > 0 ? (
              cars.map((car) => <CarCard key={car._id} car={car} />)
            ) : (
              <div className="col-span-full py-16 text-center text-gray-500">No cars listed currently. Please add via admin panel.</div>
            )}
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1.5 block">Core Strengths</span>
          <h2 className="text-3xl font-extrabold text-gray-950 dark:text-white mb-4">Why Buy or Sell With Us?</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            We deliver the ultimate buying experience, combining vehicle testing with verified ownership trails.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="p-8 rounded-3xl bg-white border border-gray-100 dark:bg-slate-900 dark:border-slate-800 shadow-sm transition-transform duration-300 hover:-translate-y-2 flex flex-col items-center text-center">
            <div className="p-4 bg-blue-500/10 text-blue-600 rounded-2xl mb-6">
              <Shield className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">100% Certified Vehicles</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Every vehicle in our catalog goes through an exhaustive multi-point inspection check for mechanical status, structural integrity, and ownership records.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-8 rounded-3xl bg-white border border-gray-100 dark:bg-slate-900 dark:border-slate-800 shadow-sm transition-transform duration-300 hover:-translate-y-2 flex flex-col items-center text-center">
            <div className="p-4 bg-yellow-500/10 text-yellow-600 rounded-2xl mb-6">
              <Award className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Luxury & Comfort Handpicked</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              We specialize in sourcing high-end trims and limited editions. Get top-tier amenities, custom configurations, and immaculate paint finishes.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-8 rounded-3xl bg-white border border-gray-100 dark:bg-slate-900 dark:border-slate-800 shadow-sm transition-transform duration-300 hover:-translate-y-2 flex flex-col items-center text-center">
            <div className="p-4 bg-emerald-500/10 text-emerald-600 rounded-2xl mb-6">
              <Users className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Instant Customer Support</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Need trade-in options or immediate financing options? Contact our dedicated support team 24/7. We negotiate best value ratios for your luxury assets.
            </p>
          </div>
        </div>
      </div>

      {/* Review Testimonials */}
      <div className="bg-slate-900 text-white py-20 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1.5 block">Client Testimonials</span>
            <h2 className="text-3xl font-extrabold">Loved by Elite Car Owners</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {testimonials.map((test, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-slate-800/40 border border-slate-800 relative flex flex-col justify-between">
                <MessageSquare className="absolute top-6 right-8 h-10 w-10 text-blue-500/10 fill-current" />
                <div className="flex gap-1 mb-4 text-yellow-500">
                  {[...Array(test.rating)].map((_, i) => <Star key={i} className="h-4.5 w-4.5 fill-current" />)}
                </div>
                <p className="text-slate-300 text-base italic leading-relaxed mb-6 font-medium">
                  "{test.comment}"
                </p>
                <div className="flex items-center gap-4">
                  <img src={test.avatar} alt={test.name} className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-white text-base">{test.name}</h4>
                    <span className="text-xs text-blue-400 font-semibold">{test.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
