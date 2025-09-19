import React, { useState } from 'react';
import Header from '../Shared/Header';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState(null); // success or error
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50">
      <Header />

      <section className="max-w-4xl mx-auto p-6 sm:p-12 mt-32 mb-20 bg-white rounded-3xl shadow-lg">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6 text-center">
          Contact Us
        </h1>
        <p className="text-center text-gray-700 mb-12 max-w-xl mx-auto">
          Have questions or want to place an order? Reach out to us and we’ll get back to you shortly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-orange-500 mb-3">Mithai Palace</h2>
              <p className="text-gray-700">
                123 Sweet Street,<br />
                Mumbai, Maharashtra, India
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Phone</h3>
              <p className="text-gray-700">+91 98765 43210</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Email</h3>
              <p className="text-gray-700">contact@mithaipalace.in</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Working Hours</h3>
              <p className="text-gray-700">Mon - Sun: 9 AM - 9 PM</p>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 transition resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold py-3 rounded-lg shadow-lg hover:from-orange-600 hover:to-pink-600 transition-colors duration-300 disabled:opacity-50"
            >
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'success' && (
              <p className="text-green-600 mt-2 text-center font-medium">Thank you! Your message has been sent.</p>
            )}
            {status === 'error' && (
              <p className="text-red-600 mt-2 text-center font-medium">Oops! Something went wrong. Please try again.</p>
            )}
          </form>
        </div>

        {/* Map Placeholder */}
        <div className="mt-16 w-full h-64 bg-gray-200 rounded-2xl flex items-center justify-center text-gray-500 text-lg italic">
          Map Placeholder - Integrate Google Maps or other map here
        </div>
      </section>
    </div>
  );
};

export default Contact;
