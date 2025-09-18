import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="w-full fixed top-0 left-0 bg-white/95 backdrop-blur-md shadow-lg z-50 border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Left Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link 
              to="/about" 
              className="text-gray-700 hover:text-orange-500 font-medium transition-colors duration-200 relative group"
            >
              About Us
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-pink-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              to="/menu" 
              className="text-gray-700 hover:text-orange-500 font-medium transition-colors duration-200 relative group"
            >
              Our Menu
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-pink-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              to="/specialties" 
              className="text-gray-700 hover:text-orange-500 font-medium transition-colors duration-200 relative group"
            >
              Specialties
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-pink-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          {/* Logo - Center */}
          <div className="flex-1 lg:flex-none text-center">
            <Link to="/" className="inline-flex items-center space-x-3 group">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl">🪔</span>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
              </div>
              <div className="text-left">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                  Mithai Palace
                </h1>
                <p className="text-xs text-gray-500 font-medium tracking-wider">
                  AUTHENTIC INDIAN SWEETS
                </p>
              </div>
            </Link>
          </div>
commonDashboard
          {/* Right Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">
                      {user.name?.charAt(0) || user.email?.charAt(0)}
                    </span>
                  </div>
                  <span className="text-gray-700 font-medium">
                    Hello, {user.name || user.email?.split('@')[0]}
                  </span>
                </div>
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="px-4 py-2 bg-blue-500 text-white font-medium rounded-full hover:bg-blue-600 transition-colors duration-200"
                  >
                    Admin Panel
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="px-4 py-2 bg-red-500 text-white font-medium rounded-full hover:bg-red-600 transition-colors duration-200"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-orange-500 font-medium transition-colors duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-medium rounded-full hover:from-orange-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  Register
                </Link>
                <Link
                  to="/contact"
                  className="text-gray-700 hover:text-orange-500 font-medium transition-colors duration-200"
                >
                  Contact
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:bg-orange-50 transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-orange-100 py-4">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/about" 
                className="text-gray-700 hover:text-orange-500 font-medium px-4 py-2 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
              <Link 
                to="/menu" 
                className="text-gray-700 hover:text-orange-500 font-medium px-4 py-2 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Our Menu
              </Link>
              <Link 
                to="/specialties" 
                className="text-gray-700 hover:text-orange-500 font-medium px-4 py-2 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Specialties
              </Link>
              
              <div className="border-t border-gray-200 pt-4">
                {user ? (
                  <div className="flex flex-col space-y-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-semibold">
                          {user.name?.charAt(0) || user.email?.charAt(0)}
                        </span>
                      </div>
                      <span className="text-gray-700 font-medium">
                        {user.name || user.email?.split('@')[0]}
                      </span>
                    </div>
                    {user.role === 'admin' && (
                      <Link
                        to="/admin"
                        className="px-4 py-2 bg-blue-500 text-white font-medium rounded-full hover:bg-blue-600 transition-colors duration-200 text-center"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Admin Panel
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        setIsMenuOpen(false);
                      }}
                      className="px-4 py-2 bg-red-500 text-white font-medium rounded-full hover:bg-red-600 transition-colors duration-200"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col space-y-3 px-4">
                    <Link
                      to="/login"
                      className="text-gray-700 hover:text-orange-500 font-medium py-2 transition-colors duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-medium rounded-full hover:from-orange-600 hover:to-pink-600 transition-all duration-200 text-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Register
                    </Link>
                    <Link
                      to="/contact"
                      className="text-gray-700 hover:text-orange-500 font-medium py-2 transition-colors duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Contact
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
