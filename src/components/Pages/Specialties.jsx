import React from 'react';
import Header from '../Shared/Header';

const Specialties = () => {
  const specialties = [
    {
      id: 1,
      name: 'Kesar Pista Roll',
      category: 'Indian Specialty',
      image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=400&fit=crop',
      description: 'Saffron-infused pista roll made with pure ghee and premium nuts, an exquisite treat bursting with flavor.',
      price: 120,
    },
    {
      id: 2,
      name: 'Motichoor Ladoo',
      category: 'Indian Specialty',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
      description: 'Delicate tiny gram flour balls, fried and soaked in sugar syrup, crafted for a melt-in-mouth experience.',
      price: 90,
    },
    {
      id: 3,
      name: 'Chocolate Samosa',
      category: 'International Fusion',
      image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=400&h=400&fit=crop',
      description: 'A fusion conquering hearts: crispy samosa shell filled with rich chocolate ganache, perfect balance of sweet and crunch.',
      price: 85,
    },
    {
      id: 4,
      name: 'Rasmalai Cheesecake',
      category: 'International Fusion',
      image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=400&h=400&fit=crop',
      description: 'Classic Rasmalai flavor transformed into a luscious cheesecake, blending creamy texture with aromatic cardamom.',
      price: 150,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50">
      <Header />
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">Our Specialties</h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Discover our signature sweets crafted with passion and tradition, blending authentic flavors with new twists.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {specialties.map(sweet => (
            <div key={sweet.id} className="bg-white rounded-3xl shadow-lg overflow-hidden group hover:shadow-2xl transition-shadow duration-300">
              <div className="relative overflow-hidden h-64">
                <img
                  src={sweet.image}
                  alt={sweet.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full px-4 py-1 text-sm font-semibold shadow-lg">
                  {sweet.category}
                </span>
              </div>
              <div className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-orange-500 transition-colors duration-300">{sweet.name}</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">{sweet.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-orange-500">₹{sweet.price}</span>
                  <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full font-semibold hover:from-orange-600 hover:to-pink-600 transition duration-300 transform hover:scale-105 shadow-lg">
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Specialties;
