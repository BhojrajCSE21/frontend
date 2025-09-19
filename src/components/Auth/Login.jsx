import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(formData.email, formData.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* Left side - Form */}
        <div className="p-12">
          <div className="mb-10 text-center">
            <div className="mx-auto w-24 h-24 bg-gradient-to-r from-orange-400 via-pink-500 to-pink-600 rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-5xl">🪔</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Welcome Back!</h2>
            <p className="mt-2 text-gray-600">Login to your Mithai Palace account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="email" className="block text-gray-700 mb-2 font-medium">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="your@example.com"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-orange-500 focus:ring-2 focus:ring-pink-500 focus:outline-none transition"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-gray-700 mb-2 font-medium">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                placeholder="********"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-orange-500 focus:ring-2 focus:ring-pink-500 focus:outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-3 rounded-lg font-semibold shadow-lg hover:from-orange-600 hover:to-pink-600 transition duration-300 transform hover:scale-105 disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link to="/forgot-password" className="text-sm text-orange-500 hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="mt-4 text-center text-gray-700">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="text-pink-500 hover:underline font-semibold">
              Register
            </Link>
          </div>
        </div>

        {/* Right side - Image and text */}
        <div
          className="relative hidden lg:flex items-center justify-center rounded-r-3xl"
          style={{
            background: 'linear-gradient(135deg, #ee7724, #d8363a, #dd3675, #b44593)'
          }}
        >
          <div className="p-12 max-w-md text-white text-center">
            <h3 className="text-3xl font-bold mb-6">Welcome to Sweet Shop Management</h3>
            <p className="text-lg leading-relaxed">
              Manage your sweet inventory, track sales, and provide an amazing experience for your customers. Our comprehensive system helps you streamline operations and grow your sweet business efficiently.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
