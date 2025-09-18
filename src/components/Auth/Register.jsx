import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
    }

    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, number, and special character';
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password
      });
      navigate('/login', { 
        state: { message: 'Registration successful! Please login with your credentials.' }
      });
    } catch (err) {
      setErrors({
        general: err.response?.data?.message || 'Registration failed. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-neutral-200 dark:bg-neutral-700 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-xl overflow-hidden">
          <div className="lg:flex">
            {/* Left column - Registration form */}
            <div className="lg:w-1/2 p-8 md:p-12">
              {/* Logo section */}
              <div className="text-center mb-8">
                <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-r from-orange-400 via-red-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-4xl">🍬</span>
                </div>
                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
                  Join Sweet Shop Management
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <p className="text-gray-600 dark:text-gray-300 text-center">
                  Create your account to get started
                </p>

                {/* General error message */}
                {errors.general && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm">
                    {errors.general}
                  </div>
                )}

                {/* Name field */}
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 border rounded-md focus:ring-2 focus:border-transparent outline-none transition-all duration-200 peer placeholder-transparent ${
                      errors.name 
                        ? 'border-red-300 focus:ring-red-500' 
                        : 'border-gray-300 focus:ring-blue-500'
                    }`}
                    placeholder="Full Name"
                  />
                  <label 
                    htmlFor="name" 
                    className={`absolute left-4 -top-2.5 bg-white px-1 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-2.5 peer-focus:text-sm ${
                      errors.name
                        ? 'text-red-600 peer-placeholder-shown:text-gray-400 peer-focus:text-red-600'
                        : 'text-gray-600 peer-placeholder-shown:text-gray-400 peer-focus:text-blue-600'
                    }`}
                  >
                    Full Name
                  </label>
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                  )}
                </div>

                {/* Email field */}
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 border rounded-md focus:ring-2 focus:border-transparent outline-none transition-all duration-200 peer placeholder-transparent ${
                      errors.email 
                        ? 'border-red-300 focus:ring-red-500' 
                        : 'border-gray-300 focus:ring-blue-500'
                    }`}
                    placeholder="Email"
                  />
                  <label 
                    htmlFor="email" 
                    className={`absolute left-4 -top-2.5 bg-white px-1 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-2.5 peer-focus:text-sm ${
                      errors.email
                        ? 'text-red-600 peer-placeholder-shown:text-gray-400 peer-focus:text-red-600'
                        : 'text-gray-600 peer-placeholder-shown:text-gray-400 peer-focus:text-blue-600'
                    }`}
                  >
                    Email
                  </label>
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                {/* Password field */}
                <div className="relative">
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 border rounded-md focus:ring-2 focus:border-transparent outline-none transition-all duration-200 peer placeholder-transparent ${
                      errors.password 
                        ? 'border-red-300 focus:ring-red-500' 
                        : 'border-gray-300 focus:ring-blue-500'
                    }`}
                    placeholder="Password"
                  />
                  <label 
                    htmlFor="password" 
                    className={`absolute left-4 -top-2.5 bg-white px-1 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-2.5 peer-focus:text-sm ${
                      errors.password
                        ? 'text-red-600 peer-placeholder-shown:text-gray-400 peer-focus:text-red-600'
                        : 'text-gray-600 peer-placeholder-shown:text-gray-400 peer-focus:text-blue-600'
                    }`}
                  >
                    Password
                  </label>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                  )}
                </div>

                {/* Confirm Password field */}
                <div className="relative">
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 border rounded-md focus:ring-2 focus:border-transparent outline-none transition-all duration-200 peer placeholder-transparent ${
                      errors.confirmPassword 
                        ? 'border-red-300 focus:ring-red-500' 
                        : 'border-gray-300 focus:ring-blue-500'
                    }`}
                    placeholder="Confirm Password"
                  />
                  <label 
                    htmlFor="confirmPassword" 
                    className={`absolute left-4 -top-2.5 bg-white px-1 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-2.5 peer-focus:text-sm ${
                      errors.confirmPassword
                        ? 'text-red-600 peer-placeholder-shown:text-gray-400 peer-focus:text-red-600'
                        : 'text-gray-600 peer-placeholder-shown:text-gray-400 peer-focus:text-blue-600'
                    }`}
                  >
                    Confirm Password
                  </label>
                  {errors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
                  )}
                </div>

                {/* Password requirements */}
                <div className="text-xs text-gray-500 space-y-1">
                  <p>Password must contain:</p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>At least 8 characters</li>
                    <li>One uppercase letter</li>
                    <li>One lowercase letter</li>
                    <li>One number</li>
                    <li>One special character (@$!%*?&)</li>
                  </ul>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-6 text-white font-medium text-sm uppercase tracking-wide rounded-md shadow-lg transition-all duration-200 hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    background: "linear-gradient(to right, #ee7724, #d8363a, #dd3675, #b44593)",
                  }}
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </button>

                {/* Login link */}
                <div className="flex items-center justify-center space-x-2 pt-4">
                  <span className="text-gray-600">Already have an account?</span>
                  <Link
                    to="/login"
                    className="px-4 py-2 border-2 border-blue-500 text-blue-500 text-sm font-medium uppercase tracking-wide rounded-md transition-all duration-200 hover:bg-blue-50 hover:border-blue-600 hover:text-blue-600 transform hover:scale-105"
                  >
                    Sign In
                  </Link>
                </div>
              </form>
            </div>

            {/* Right column - Background image */}
            <div 
              className="lg:w-1/2 p-12 flex items-center justify-center text-white"
              style={{
                background: "linear-gradient(to right, #ee7724, #d8363a, #dd3675, #b44593)",
              }}
            >
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-semibold mb-6">
                  Start Managing Your Sweet Business
                </h3>
                <p className="text-lg opacity-90 leading-relaxed mb-6">
                  Join thousands of sweet shop owners who trust our platform to manage 
                  their inventory, track sales, and grow their business efficiently.
                </p>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                    <span>Inventory Management</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                    <span>Sales Tracking</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                    <span>Customer Management</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                    <span>Analytics & Reports</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
