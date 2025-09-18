import React from 'react';
import Header from '../Shared/Header';

const AboutUs = () => {
  const milestones = [
    {
      year: '1985',
      title: 'The Beginning',
      description: 'Started as a small family business with traditional recipes passed down through generations',
      icon: '🏪'
    },
    {
      year: '1995',
      title: 'First Expansion',
      description: 'Opened our second location and introduced international sweets alongside traditional Indian mithai',
      icon: '🌟'
    },
    {
      year: '2005',
      title: 'Quality Recognition',
      description: 'Received the "Best Traditional Sweets" award from the Indian Confectioners Association',
      icon: '🏆'
    },
    {
      year: '2015',
      title: 'Digital Revolution',
      description: 'Launched online ordering system and expanded delivery services across the city',
      icon: '💻'
    },
    {
      year: '2025',
      title: 'Modern Management',
      description: 'Introduced advanced inventory management system while preserving traditional recipes',
      icon: '🚀'
    }
  ];

  const values = [
    {
      icon: '🪔',
      title: 'Authenticity',
      description: 'Every sweet is made using traditional recipes passed down through four generations of master confectioners.'
    },
    {
      icon: '🌱',
      title: 'Quality Ingredients',
      description: 'We source the finest ingredients - pure ghee, fresh milk, premium nuts, and authentic spices from trusted suppliers.'
    },
    {
      icon: '❤️',
      title: 'Family Tradition',
      description: 'What started as a family recipe book has grown into a beloved institution serving thousands of families.'
    },
    {
      icon: '🌍',
      title: 'Global Fusion',
      description: 'While honoring tradition, we embrace innovation by offering international delights alongside classic Indian sweets.'
    }
  ];

  const team = [
    {
      name: 'Rajesh Sharma',
      role: 'Founder & Master Confectioner',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
      description: 'Third-generation sweet maker with 40+ years of experience in traditional Indian confectionery.'
    },
    {
      name: 'Priya Sharma',
      role: 'Operations Manager',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b120?w=300&h=300&fit=crop&crop=face',
      description: 'MBA in Operations, modernizing our processes while maintaining quality and tradition.'
    },
    {
      name: 'Vikram Patel',
      role: 'Head Chef - International Division',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
      description: 'Trained in European pastry arts, bringing global flavors to complement our Indian heritage.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-100/80 to-pink-100/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block p-3 bg-orange-500/10 rounded-2xl mb-6">
              <span className="text-6xl">🪔</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Our Sweet
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500"> Journey</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              For nearly four decades, Mithai Palace has been crafting moments of joy through authentic Indian sweets and international delights. Our story is one of tradition, innovation, and an unwavering commitment to sweetness.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">
                A Legacy Born from
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500"> Passion</span>
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  In 1985, our founder Rajesh Sharma opened the doors of Mithai Palace with a simple dream: to share the authentic flavors of traditional Indian sweets with the world. What began as a small shop in the heart of the city has grown into a beloved institution.
                </p>
                <p>
                  Our recipes have been carefully preserved and passed down through generations. Each Gulab Jamun, Rasgulla, and Kaju Katli is made with the same love and attention to detail that our great-grandmother used in her kitchen decades ago.
                </p>
                <p>
                  Today, while we honor our traditional roots, we've also embraced innovation. Our international delights section features carefully curated sweets from around the world, creating a perfect harmony between the familiar and the exotic.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500">40+</div>
                  <div className="text-gray-600">Years of Excellence</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pink-500">50+</div>
                  <div className="text-gray-600">Sweet Varieties</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500">1M+</div>
                  <div className="text-gray-600">Happy Customers</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600&h=800&fit=crop"
                  alt="Traditional Sweet Making"
                  className="rounded-3xl shadow-2xl w-full"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-orange-200 to-pink-200 rounded-full opacity-60 animate-bounce"></div>
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-pink-200 to-orange-200 rounded-full opacity-80 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gradient-to-r from-orange-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey Through Time</h2>
            <p className="text-xl text-gray-600">Milestones that shaped Mithai Palace into what it is today</p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-500 to-pink-500 hidden lg:block"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className={`flex flex-col lg:flex-row items-center ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}>
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                      <div className="flex items-center mb-4">
                        <span className="text-4xl mr-4">{milestone.icon}</span>
                        <div>
                          <div className="text-3xl font-bold text-orange-500">{milestone.year}</div>
                          <h3 className="text-xl font-bold text-gray-900">{milestone.title}</h3>
                        </div>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="hidden lg:flex w-2/12 justify-center">
                    <div className="w-6 h-6 bg-white border-4 border-orange-500 rounded-full shadow-lg"></div>
                  </div>
                  <div className="w-full lg:w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-shadow">
                  <span className="text-3xl">{value.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-r from-orange-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">The passionate people behind every sweet creation</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-orange-500 font-semibold mb-4">{member.role}</p>
                  <p className="text-gray-600 leading-relaxed">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-pink-500 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Join Our Sweet Family</h2>
          <p className="text-xl mb-8 opacity-90">
            Experience the perfect blend of tradition and innovation. Visit us today and taste the difference that four decades of expertise makes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-orange-500 font-semibold rounded-full hover:bg-gray-100 transition-colors transform hover:scale-105">
              Visit Our Store
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-orange-500 transition-all">
              Explore Our Menu
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
