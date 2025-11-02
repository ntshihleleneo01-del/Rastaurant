import React, { useState, useMemo } from 'react';
import { FaMapMarkerAlt, FaInfoCircle, FaSignOutAlt, FaArrowLeft, FaMapMarkedAlt } from 'react-icons/fa';
import MapModal from './components/MapModal';

// BackButton component
const BackButton = ({ onClick }) => (
  <button 
    onClick={onClick} 
    className="back-button"
    aria-label="Go back"
  >
    <FaArrowLeft /> Back
  </button>
);
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [reservation, setReservation] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: 2
  });

  const menuItems = [
    { 
      id: 1, 
      name: 'Chinese Special', 
      price: 189, 
      description: 'Delicious Chinese cuisine with fresh ingredients and authentic flavors',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    { 
      id: 2, 
      name: 'Motoho Drink', 
      price: 45, 
      description: 'Refreshing traditional Basotho fermented sorghum drink',
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    { 
      id: 3, 
      name: 'Likhobe', 
      price: 129, 
      description: 'Traditional bean stew with maize and peanuts',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    { 
      id: 4, 
      name: 'Makoenya', 
      price: 45, 
      description: 'Deep-fried bread, perfect with tea or coffee',
      image: 'https://images.unsplash.com/photo-1509440559593-44e275e63f91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
  ];
  
  const renderPrice = (price) => {
    return `M${price.toFixed(2)}`;
  };
  
  const renderRating = (rating) => {
    return '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating));
  };
  
  const getPriceLevel = (priceRange) => {
    return '★'.repeat(priceRange.length);
  };

  const [searchTerm, setSearchTerm] = useState('');

  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [bookingDetails, setBookingDetails] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: 2,
    specialRequests: ''
  });

  const [selectedRestaurantForMap, setSelectedRestaurantForMap] = useState(null);
  

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    alert(`Booking confirmed at ${selectedRestaurant.name} for ${bookingDetails.guests} people on ${bookingDetails.date} at ${bookingDetails.time}`);
    setSelectedRestaurant(null);
    setBookingDetails({
      name: '',
      email: '',
      date: '',
      time: '',
      guests: 2,
      specialRequests: ''
    });
  };

  const restaurants = [
    {
      id: 1,
      name: 'Cafe What',
      address: 'Kingsway Road, Maseru 100, Lesotho',
      description: 'Popular café serving both local and international cuisine with a great view of the city.',
      cuisine: 'Lesotho Fusion',
      rating: 4.5,
      priceRange: '$$',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      phone: '+266 2232 0000',
      email: 'info@cafewhat.co.ls',
      hours: 'Mon-Sun: 8:00 AM - 10:00 PM',
      website: 'www.cafewhat.co.ls',
      location: { lat: -29.3100, lng: 27.4800 }, // Maseru coordinates
    },
    {
      id: 2,
      name: 'Semonkong Lodge',
      address: 'Semonkong, Lesotho',
      description: 'Lodge restaurant known for traditional Basotho dishes and stunning mountain views.',
      cuisine: 'Traditional Basotho',
      rating: 4.7,
      priceRange: '$$$',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 3,
      name: 'The Hub',
      address: 'Pioneer Road, Maseru 100, Lesotho',
      description: 'Cozy spot offering a mix of local and international dishes with fresh, local ingredients.',
      cuisine: 'International',
      rating: 4.3,
      priceRange: '$$',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 4,
      name: 'Mount Maluti Hotel Restaurant',
      address: 'Teyateyaneng, Lesotho',
      description: 'Elegant dining with a selection of local specialties and international cuisine.',
      cuisine: 'Lesotho Fine Dining',
      rating: 4.4,
      priceRange: '$$$',
      image: 'https://images.unsplash.com/photo-1566668500685-4f0e4a4f191e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 5,
      name: 'Mokhotlong Hotel Restaurant',
      address: 'Mokhotlong, Lesotho',
      description: 'Traditional Basotho cuisine in the heart of the Maloti Mountains.',
      cuisine: 'Traditional Basotho',
      rating: 4.2,
      priceRange: '$$',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 6,
      name: 'Khubetsoana Lodge & Restaurant',
      address: 'Maseru West, Lesotho',
      description: 'Rustic lodge restaurant serving authentic Basotho dishes in a traditional setting.',
      cuisine: 'Traditional Basotho',
      rating: 4.6,
      priceRange: '$$',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 7,
      name: 'Lancer\'s Inn',
      address: 'Kingsway, Maseru, Lesotho',
      description: 'Long-standing restaurant offering a mix of local and international cuisine.',
      cuisine: 'International',
      rating: 4.1,
      priceRange: '$$',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 8,
      name: 'Victoria Hotel',
      address: 'Mafeteng, Lesotho',
      description: 'Historic hotel restaurant serving traditional Lesotho dishes with a modern twist.',
      cuisine: 'Lesotho Fusion',
      rating: 4.3,
      priceRange: '$$',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 9,
      name: 'Thaba Bosiu Cultural Village',
      address: 'Thaba Bosiu, Lesotho',
      description: 'Cultural experience with traditional Basotho food and entertainment.',
      cuisine: 'Traditional Basotho',
      rating: 4.8,
      priceRange: '$$$',
      image: 'https://images.unsplash.com/photo-1580331291383-96aaba1d6f4f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 10,
      name: 'Avani Lesotho Hotel',
      address: 'Kingsway, Maseru, Lesotho',
      description: 'Upscale dining with a selection of international and local dishes.',
      cuisine: 'International',
      rating: 4.5,
      priceRange: '$$$',
      image: 'https://images.unsplash.com/photo-1566668500685-4f0e4a4f191e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 11,
      name: 'Lancer\'s Gap',
      address: 'Pioneer Road, Maseru, Lesotho',
      description: 'Popular local spot for traditional meals and drinks.',
      cuisine: 'Traditional Basotho',
      rating: 4.0,
      priceRange: '$',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    },
    {
      id: 12,
      name: 'Liphofung Cave Cultural Centre',
      address: 'Butha-Buthe, Lesotho',
      description: 'Cultural center offering traditional Basotho food in a historic setting.',
      cuisine: 'Traditional Basotho',
      rating: 4.6,
      priceRange: '$$',
      image: 'https://images.unsplash.com/photo-1580331291383-96aaba1d6f4f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    }
  ];

  const filteredRestaurants = restaurants.filter(restaurant => 
    restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase()) ||
    restaurant.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    restaurant.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setReservation(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Reservation confirmed for ${reservation.name} on ${reservation.date} at ${reservation.time}`);
  };

  return (
    <div className="app">
      <header className="main-header">
        <nav className="main-nav">
          <div className="logo">
            <span className="logo-icon">🍽️</span>
            <span>Lesotho Restaurants</span>
          </div>
          <div className="nav-links">
            <button 
              onClick={() => setActiveTab('home')} 
              className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
            >
              <span className="nav-icon">🏠</span>
              <span>Home</span>
            </button>
            <button 
              onClick={() => setActiveTab('menu')} 
              className={`nav-link ${activeTab === 'menu' ? 'active' : ''}`}
            >
              <span className="nav-icon">📋</span>
              <span>Menu</span>
            </button>
            <button 
              onClick={() => setActiveTab('restaurants')} 
              className={`nav-link ${activeTab === 'restaurants' ? 'active' : ''}`}
            >
              <span className="nav-icon">🏨</span>
              <span>Restaurants</span>
            </button>
            <button 
              onClick={() => setActiveTab('reservations')} 
              className={`nav-link ${activeTab === 'reservations' ? 'active' : ''}`}
            >
              <span className="nav-icon">📅</span>
              <span>Reservations</span>
            </button>
            <div className="user-actions">
              <span className="user-email">mashai@gmail.com</span>
              <button className="logout-button">
                <FaSignOutAlt /> Logout
              </button>
            </div>
          </div>
        </nav>
      </header>

      <main>
        {activeTab === 'home' && (
          <div className="hero">
            <BackButton onClick={() => setActiveTab('home')} />
            <h1>Welcome to Lesotho</h1>
            <h2>Discover Local Cuisine</h2>
            <p>Experience the best restaurants across the Mountain Kingdom</p>
            <div className="hero-buttons">
              <button className="cta-button" onClick={() => setActiveTab('restaurants')}>Explore Restaurants</button>
              <button className="cta-button secondary" onClick={() => setActiveTab('menu')}>View Menu</button>
            </div>
          </div>
        )}

        {activeTab === 'menu' && (
          <section className="menu">
            <BackButton onClick={() => setActiveTab('home')} />
            <h2>Our Menu</h2>
            <div className="menu-grid">
              {menuItems.map(item => (
                <div key={item.id} className="menu-item">
                  <div className="menu-item-content">
                    <div className="menu-image" style={{ backgroundImage: `url(${item.image})` }}></div>
                    <div className="menu-details">
                      <h3>{item.name}</h3>
                      <p className="description">{item.description}</p>
                      <p className="price">{renderPrice(item.price)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'reservations' && (
          <section className="reservations">
            <BackButton onClick={() => setActiveTab('home')} />
            <h2>Make a Reservation</h2>
            <form onSubmit={handleSubmit} className="reservation-form">
              <input
                type="text"
                name="name"
                value={reservation.name}
                onChange={handleInputChange}
                placeholder="Your Name"
                required
              />
              <input
                type="email"
                name="email"
                value={reservation.email}
                onChange={handleInputChange}
                placeholder="Email"
                required
              />
              <input
                type="date"
                name="date"
                value={reservation.date}
                onChange={handleInputChange}
                required
              />
              <input
                type="time"
                name="time"
                value={reservation.time}
                onChange={handleInputChange}
                required
              />
              <select
                name="guests"
                value={reservation.guests}
                onChange={handleInputChange}
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'person' : 'people'}</option>
                ))}
              </select>
              <button type="submit" className="cta-button">Book Table</button>
            </form>
          </section>
        )}

        {activeTab === 'restaurants' && (
          <section className="restaurants-section">
            <BackButton onClick={() => setActiveTab('home')} />
            <h2>Beautiful Restaurants</h2>
            <div className="search-container">
              <input
                type="text"
                placeholder="Search restaurants by name, cuisine, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <div className="restaurants-grid">
              {filteredRestaurants.length > 0 ? (
                filteredRestaurants.map(restaurant => (
                  <div key={restaurant.id} className="restaurant-card">
                    <div 
                      className="restaurant-image" 
                      style={{ backgroundImage: `url(${restaurant.image})` }}
                    >
                      <div className="restaurant-rating">
                        <span className="rating-stars">{renderRating(restaurant.rating)}</span>
                        <span className="price-level">{getPriceLevel(restaurant.priceRange)}</span>
                      </div>
                    </div>
                    <div className="restaurant-info">
                      <div className="restaurant-header">
                        <h3>{restaurant.name}</h3>
                        <span className="cuisine-tag">{restaurant.cuisine}</span>
                      </div>
                      <p className="restaurant-address">
                        <FaMapMarkerAlt /> {restaurant.address}
                      </p>
                      <div className="restaurant-contact">
                        <p><strong>Phone:</strong> {restaurant.phone || 'Not available'}</p>
                        <p><strong>Email:</strong> {restaurant.email || 'Not available'}</p>
                        <p><strong>Hours:</strong> {restaurant.hours || 'Varies'}</p>
                        {restaurant.website && <p><strong>Website:</strong> <a href={`http://${restaurant.website}`} target="_blank" rel="noopener noreferrer">{restaurant.website}</a></p>}
                      </div>
                      <p className="restaurant-description">{restaurant.description}</p>
                      <div className="restaurant-actions">
                        <button 
                          className="book-button"
                          onClick={() => setSelectedRestaurant(restaurant)}
                        >
                          Book a Table
                        </button>
                        {restaurant.location && (
                          <button 
                            className="map-button"
                            onClick={() => setSelectedRestaurantForMap(restaurant)}
                          >
                            <FaMapMarkedAlt /> View on Map
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p>No restaurants found.</p>
              )}
            </div>
          </section>
        )}

        {/* Booking Modal */}
        {selectedRestaurantForMap && (
          <MapModal
            isOpen={!!selectedRestaurantForMap}
            onClose={() => setSelectedRestaurantForMap(null)}
            location={selectedRestaurantForMap.location}
            name={selectedRestaurantForMap.name}
          />
        )}

        {selectedRestaurant && (
          <div className="modal-overlay">
            <div className="booking-modal">
              <button className="close-button" onClick={() => setSelectedRestaurant(null)}>×</button>
              <h2>Book a Table at {selectedRestaurant.name}</h2>
              <form onSubmit={handleBookingSubmit}>
                <div className="form-group">
                  <label>Your Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    value={bookingDetails.name}
                    onChange={handleBookingChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input 
                    type="email" 
                    name="email" 
                    value={bookingDetails.email}
                    onChange={handleBookingChange}
                    required 
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Date</label>
                    <input 
                      type="date" 
                      name="date" 
                      value={bookingDetails.date}
                      onChange={handleBookingChange}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label>Time</label>
                    <input 
                      type="time" 
                      name="time" 
                      value={bookingDetails.time}
                      onChange={handleBookingChange}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label>Guests</label>
                    <select 
                      name="guests" 
                      value={bookingDetails.guests}
                      onChange={handleBookingChange}
                      required
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'person' : 'people'}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Special Requests (Optional)</label>
                  <textarea 
                    name="specialRequests" 
                    value={bookingDetails.specialRequests}
                    onChange={handleBookingChange}
                    rows="3"
                  />
                </div>
                <button type="submit" className="submit-booking">Confirm Booking</button>
              </form>
            </div>
          </div>
        )}
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Lesotho Restaurants. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
