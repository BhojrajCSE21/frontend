import React, { useState, useEffect } from 'react';
import Header from '../Shared/Header';

const Menu = () => {
  const [sweets, setSweets] = useState([]);
  const [filteredSweets, setFilteredSweets] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  const categories = [
    { value: 'all', label: 'All' },
    { value: 'indian-traditional', label: 'Indian Traditional' },
    { value: 'foreign-delights', label: 'Foreign Delights' }
  ];

  const mockSweets = [
    {
      id: 1,
      name: 'Gulab Jamun',
      category: 'indian-traditional',
      price: 45,
      image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=400&fit=crop',
      description: 'Soft, spongy milk-based balls soaked in sugar syrup.'
    },
    {
      id: 2,
      name: 'Rasgulla',
      category: 'indian-traditional',
      price: 38,
      image: 'https://images.unsplash.com/photo-1626132647523-66f9bf380027?w=400&h=400&fit=crop',
      description: 'Fresh cottage cheese dumplings in light sugar syrup.'
    },
    {
      id: 3,
      name: 'French Macarons',
      category: 'foreign-delights',
      price: 55,
      image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=400&fit=crop',
      description: 'Delicate almond-based meringue cookies with ganache filling.'
    },
    {
      id: 4,
      name: 'Baklava',
      category: 'foreign-delights',
      price: 48,
      image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&h=400&fit=crop',
      description: 'Layered pastry filled with nuts and honey syrup.'
    }
  ];

  useEffect(() => {
    setTimeout(() => {
      setSweets(mockSweets);
      setLoading(false);
    }, 800);
  }, []);

  useEffect(() => {
    filterSweets();
  }, [searchTerm, selectedCategory, sweets]);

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

  if (loading) {
    return (
      <div className="min-h-screen bg-orange-50">
        <Header />
        <div className="flex items-center justify-center h-screen">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-orange-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50">
      <Header />
      <section className="max-w-7xl mt-10 mx-auto p-6 sm:p-12">
        <h1 className="text-5xl font-extrabold text-center text-gray-900 mb-6">
          Our Menu
        </h1>
        <p className="text-center text-gray-700 mb-10 max-w-xl mx-auto">
          Explore our delightful collection of Indian traditional sweets and international specialties.
        </p>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-10">
          {/* Search input */}
          <input
            type="text"
            placeholder="Search sweets..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 w-full sm:w-80"
          />
          {/* Category select */}
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 w-full sm:w-48"
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sweets Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredSweets.length === 0 ? (
            <p className="text-center text-gray-500 col-span-full">
              No sweets found for your search or filter.
            </p>
          ) : (
            filteredSweets.map(sweet => (
              <div key={sweet.id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <img
                  src={sweet.image}
                  alt={sweet.name}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-2">{sweet.name}</h2>
                  <p className="text-gray-700 mb-4 line-clamp-3">{sweet.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-orange-500 font-bold text-lg">₹{sweet.price}</span>
                    <span
                      className={`text-sm font-semibold px-2 py-1 rounded-lg ${
                        sweet.quantity > 10 ? 'bg-green-100 text-green-700' : sweet.quantity > 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-200 text-red-700'
                      }`}
                    >
                      {sweet.quantity > 10 ? 'In Stock' : sweet.quantity > 0 ? 'Limited' : 'Out of Stock'}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Menu;
