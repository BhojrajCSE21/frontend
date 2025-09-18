import React, { useState, useEffect, useContext } from 'react';
import Header from '../Shared/Header';
import { AuthContext } from '../../contexts/AuthContext';

const SweetsList = () => {
  const [sweets, setSweets] = useState([]);
  const [filteredSweets, setFilteredSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeSection, setActiveSection] = useState('hero');

  const { user, token } = useContext(AuthContext);

  // Updated mock data with Indian sweets and foreign delights
  const mockSweets = [
    // Indian Traditional Sweets
    {
      id: 1,
      name: 'Gulab Jamun',
      category: 'indian-traditional',
      price: 45,
      quantity: 50,
      image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=400&fit=crop',
      description: 'Soft, spongy milk-based balls soaked in aromatic sugar syrup'
    },
    {
      id: 2,
      name: 'Rasgulla',
      category: 'indian-traditional',
      price: 38,
      quantity: 40,
      image: 'https://images.unsplash.com/photo-1626132647523-66f9bf380027?w=400&h=400&fit=crop',
      description: 'Fresh cottage cheese dumplings in light sugar syrup'
    },
    {
      id: 3,
      name: 'Kaju Katli',
      category: 'indian-traditional',
      price: 85,
      quantity: 30,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
      description: 'Diamond-shaped cashew fudge with silver foil'
    },
    {
      id: 4,
      name: 'Jalebi',
      category: 'indian-traditional',
      price: 35,
      quantity: 60,
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=400&fit=crop',
      description: 'Crispy spiral-shaped sweet dipped in sugar syrup'
    },
    // Foreign Delights
    {
      id: 5,
      name: 'Chocolate Truffle',
      category: 'foreign-delights',
      price: 65,
      quantity: 25,
      image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop',
      description: 'Rich Belgian dark chocolate truffle with cocoa powder'
    },
    {
      id: 6,
      name: 'French Macarons',
      category: 'foreign-delights',
      price: 55,
      quantity: 35,
      image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=400&fit=crop',
      description: 'Delicate almond-based meringue cookies with ganache filling'
    },
    {
      id: 7,
      name: 'Baklava',
      category: 'foreign-delights',
      price: 48,
      quantity: 20,
      image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&h=400&fit=crop',
      description: 'Layered pastry filled with nuts and honey syrup'
    },
    {
      id: 8,
      name: 'Tiramisu Cake',
      category: 'foreign-delights',
      price: 125,
      quantity: 15,
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=400&fit=crop',
      description: 'Classic Italian coffee-flavored dessert cake'
    }
  ];

  const categories = [
    { value: 'all', label: 'All Sweets', icon: '🍬' },
    { value: 'indian-traditional', label: 'Indian Traditional', icon: '🪔' },
    { value: 'foreign-delights', label: 'Foreign Delights', icon: '🌍' }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      rating: 5,
      comment: 'Best Gulab Jamun in the city! Authentic taste that reminds me of home.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b120?w=60&h=60&fit=crop&crop=face'
    },
    {
      id: 2,
      name: 'John Mitchell',
      rating: 5,
      comment: 'The chocolate truffles are absolutely divine. Perfect blend of traditional and modern!',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face'
    },
    {
      id: 3,
      name: 'Anita Patel',
      rating: 5,
      comment: 'Amazing variety! Love how they have both Indian and international sweets.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face'
    }
  ];

  useEffect(() => {
    fetchSweets();
  }, []);

  useEffect(() => {
    filterSweets();
  }, [sweets, searchTerm, selectedCategory]);

  const fetchSweets = async () => {
    try {
      setTimeout(() => {
        setSweets(mockSweets);
        setLoading(false);
      }, 1000);
    } catch (err) {
      setError('Failed to fetch sweets');
      setLoading(false);
    }
  };

  const filterSweets = () => {
    let filtered = [...sweets];

    if (searchTerm) {
      filtered = filtered.filter(sweet =>
        sweet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sweet.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(sweet => sweet.category === selectedCategory);
    }

    setFilteredSweets(filtered);
  };

  const handlePurchase = async (sweetId) => {
    try {
      const updatedSweets = sweets.map(sweet => 
        sweet.id === sweetId && sweet.quantity > 0
          ? { ...sweet, quantity: sweet.quantity - 1 }
          : sweet
      );
      setSweets(updatedSweets);
    } catch (err) {
      setError('Failed to purchase sweet');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50">
        <Header />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-orange-500 mx-auto mb-4"></div>
            <p className="text-orange-600 font-semibold">Loading sweet delights...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen mt-10 bg-gradient-to-br from-orange-50 to-pink-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-100/80 to-pink-100/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-orange-500 text-white rounded-full text-sm font-semibold mb-4">
                  Since 1985 • Premium Quality
                </span>
                <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
                  Mithai
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500"> Palace</span>
                </h1>
                <p className="text-xl text-gray-600 mt-6 max-w-lg">
                  Authentic Indian sweets meets world-class delights. Experience the perfect blend of tradition and innovation in every bite.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => setActiveSection('products')}
                  className="px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold rounded-full hover:from-orange-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Explore Our Collection
                </button>
                <button className="px-8 py-4 border-2 border-orange-500 text-orange-500 font-semibold rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300">
                  Order Online
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500">50+</div>
                  <div className="text-gray-600 text-sm">Sweet Varieties</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pink-500">1M+</div>
                  <div className="text-gray-600 text-sm">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500">38+</div>
                  <div className="text-gray-600 text-sm">Years Legacy</div>
                </div>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600&h=600&fit=crop"
                  alt="Traditional Indian Sweets"
                  className="rounded-3xl shadow-2xl w-full max-w-lg mx-auto transform rotate-3 hover:rotate-0 transition-transform duration-500"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-orange-200 to-pink-200 rounded-full opacity-80 animate-pulse"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-pink-200 to-orange-200 rounded-full opacity-60 animate-bounce"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Sweet Collections</h2>
            <p className="text-xl text-gray-600">From traditional Indian mithai to international delights</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category.value
                    ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg transform scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-12">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for sweets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-4 focus:ring-orange-100 focus:border-orange-500 text-lg"
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredSweets.map(sweet => (
              <div key={sweet.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
                <div className="relative overflow-hidden">
                  <img
                    src={sweet.image}
                    alt={sweet.name}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {sweet.quantity === 0 && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <span className="text-white font-semibold bg-red-500 px-3 py-1 rounded-full">Out of Stock</span>
                    </div>
                  )}
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
                      {sweet.category === 'indian-traditional' ? '🪔 Traditional' : '🌍 International'}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-500 transition-colors">
                    {sweet.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{sweet.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-orange-500">₹{sweet.price}</span>
                    <span className="text-sm text-gray-500">Stock: {sweet.quantity}</span>
                  </div>

                  <button
                    onClick={() => handlePurchase(sweet.id)}
                    disabled={sweet.quantity === 0}
                    className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
                      sweet.quantity === 0
                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-orange-500 to-pink-500 text-white hover:from-orange-600 hover:to-pink-600 transform hover:scale-105 shadow-lg'
                    }`}
                  >
                    {sweet.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredSweets.length === 0 && (
            <div className="text-center py-16">
              <div className="text-8xl mb-6">🔍</div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">No sweets found</h3>
              <p className="text-xl text-gray-600">Try searching for something else or browse all categories</p>
              <button 
                onClick={() => {setSearchTerm(''); setSelectedCategory('all')}}
                className="mt-6 px-8 py-3 bg-orange-500 text-white font-semibold rounded-full hover:bg-orange-600 transition-colors"
              >
                Show All Sweets
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gradient-to-r from-orange-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">Spreading sweetness, one review at a time</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <div className="flex text-yellow-400">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i}>⭐</span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-500 to-pink-500 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Ready to taste the sweetness?</h2>
          <p className="text-xl mb-8 opacity-90">
            Order now and get your favorite sweets delivered fresh to your doorstep
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-orange-500 font-semibold rounded-full hover:bg-gray-100 transition-colors transform hover:scale-105">
              Order Online Now
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-orange-500 transition-all">
              Visit Our Store
            </button>
          </div>
        </div>
      </section>

      {/* Admin Floating Button */}
      {user?.role === 'admin' && (
        <div className="fixed bottom-6 right-6">
          <button className="bg-gradient-to-r from-orange-500 to-pink-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default SweetsList;
