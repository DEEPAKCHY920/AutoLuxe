import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await axios.post('/api/contact', formData);
      if (response.data.success) {
        toast.success('Your message has been received! We will contact you soon.');
        setFormData({ name: '', email: '', phone: '', message: '' });
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 transition-colors duration-300">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-1.5">Get In Touch</span>
        <h1 className="text-4xl font-extrabold text-gray-950 dark:text-white mb-4">Contact AutoLuxe Support</h1>
        <p className="text-sm text-gray-650 dark:text-gray-400">
          Have queries about an inventory listing, pricing, or want to schedule an inspection? Send us a message.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
        {/* Info Grid */}
        <div className="space-y-6">
          {/* Item 1 */}
          <div className="p-6 rounded-3xl bg-white border border-gray-150 dark:bg-slate-900 dark:border-slate-800 shadow-xs flex items-start gap-4">
            <div className="p-3 bg-blue-500/10 text-blue-600 rounded-xl mt-0.5"><MapPin className="h-5 w-5" /></div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-1">Corporate Showroom</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">100 Premium Way, Luxury District, NY 10001, USA</p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="p-6 rounded-3xl bg-white border border-gray-150 dark:bg-slate-900 dark:border-slate-800 shadow-xs flex items-start gap-4">
            <div className="p-3 bg-blue-500/10 text-blue-600 rounded-xl mt-0.5"><Phone className="h-5 w-5" /></div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-1">Call Concierge</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">+1 (555) 123-4567</p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="p-6 rounded-3xl bg-white border border-gray-150 dark:bg-slate-900 dark:border-slate-800 shadow-xs flex items-start gap-4">
            <div className="p-3 bg-blue-500/10 text-blue-600 rounded-xl mt-0.5"><Mail className="h-5 w-5" /></div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-1">Email Inquiry</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">support@autoluxe.com</p>
            </div>
          </div>

          {/* Hours info */}
          <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-xs flex items-start gap-4">
            <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl mt-0.5"><Clock className="h-5 w-5" /></div>
            <div>
              <h4 className="font-bold mb-1 text-white">Business Hours</h4>
              <p className="text-xs text-slate-400">Mon - Fri: 9:00 AM - 7:00 PM</p>
              <p className="text-xs text-slate-400">Sat: 10:00 AM - 4:00 PM</p>
            </div>
          </div>
        </div>

        {/* Contact Form Container */}
        <div className="lg:col-span-2 rounded-3xl bg-white border border-gray-150 p-8 dark:bg-slate-900 dark:border-slate-800 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <MessageSquare className="h-6 w-6 text-blue-500" />
            <span>Send a Message</span>
          </h3>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-950 dark:text-white outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Email Address</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@example.com"
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-955 dark:text-white outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex flex-col sm:col-span-2">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 (555) 000-0000"
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-955 dark:text-white outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex flex-col sm:col-span-2">
              <label className="text-xs font-bold text-gray-500 mb-2 uppercase">Your Message</label>
              <textarea
                required
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us about the vehicle you are interested in..."
                className="px-4 py-3 text-sm rounded-xl border dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-955 dark:text-white outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-lg transition-colors"
              >
                <Send className="h-4.5 w-4.5" />
                <span>{submitting ? 'Sending Message...' : 'Send Inquiry Message'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Google Map Mock Embed */}
      <div className="rounded-3xl overflow-hidden border border-gray-150 dark:border-slate-800 shadow-sm">
        <div className="h-96 relative bg-slate-200 dark:bg-slate-950 flex items-center justify-center">
          {/* Subtle grid background map style */}
          <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000')" }} />
          
          <div className="relative z-10 p-6 rounded-2xl bg-white/95 dark:bg-slate-900/95 shadow-xl max-w-sm border dark:border-slate-800 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold">
              <MapPin className="h-5 w-5" />
              <span>Showroom Map Location</span>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
              <strong>AutoLuxe Concierge Showroom</strong><br />
              100 Premium Way, Luxury District, NY 10001
            </p>
            <div className="h-px bg-gray-100 dark:bg-slate-800" />
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-center font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
