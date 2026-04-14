import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import AboutUs from './AboutUs';
import ProductList from './ProductList';
import './App.css';

function App() {
  const [view, setView] = useState('landing');
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Redux से कार्ट आइटम्स की संख्या निकालना
  const cartItems = useSelector(state => state.cart.items);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  // 7 Professional Pexels Images for Slider
  const slides = [
    {
      image: 'https://images.pexels.com/photos/3076899/pexels-photo-3076899.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      title: 'Welcome to Paradise',
      subtitle: 'Premium Indoor Plants for Your Modern Home'
    },
    {
      image: 'https://images.pexels.com/photos/796620/pexels-photo-796620.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      title: 'Breathe Pure Air',
      subtitle: 'Natural Air Purifying Plants for Every Room'
    },
    {
      image: 'https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      title: 'Minimalist Decor',
      subtitle: 'Add a Touch of Greenery to Your Office Space'
    },
    {
      image: 'https://images.pexels.com/photos/1903988/pexels-photo-1903988.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      title: 'Succulent Paradise',
      subtitle: 'Easy-to-Care Plants for Busy People'
    },
    {
      image: 'https://images.pexels.com/photos/4505171/pexels-photo-4505171.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      title: 'Balcony Sanctuary',
      subtitle: 'Transform Your Balcony into a Green Retreat'
    },
    {
      image: 'https://images.pexels.com/photos/4503734/pexels-photo-4503734.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      title: 'Garden Tools',
      subtitle: 'Professional Quality Kits for Your Garden'
    },
    {
      image: 'https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      title: 'Eco-Friendly Living',
      subtitle: '100% Organic Care for a Healthier Garden'
    }
  ];

  // Auto-scroll Slider Logic (5 Seconds)
  useEffect(() => {
    if (view === 'landing') {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [view, slides.length]);

  return (
    <div className="App">
      {/* Amazon-Style Professional Navbar */}
      <nav className="amazon-navbar">
        <div className="nav-top">
          <div className="nav-left" onClick={() => setView('landing')}>
            <div className="amazon-logo">Paradise Nursery 🌿</div>
            <div className="nav-location">
              <span className="loc-icon">📍</span>
              <div className="loc-text">
                <span className="loc-line1">Deliver to Adarsh</span>
                <span className="loc-line2">Karari, K... 212206</span>
              </div>
            </div>
          </div>

          <div className="nav-fill">
            <div className="premium-search-bar">
              <div className="search-category">All <i className="arrow-down"></i></div>
              <input type="text" placeholder="Search Paradise Nursery.in" className="search-input-field" />
              <button className="premium-search-btn">SEARCH</button>
            </div>
          </div>

          <div className="nav-right">
            <div className="nav-item">
              <span className="line1">Hello, Adarsh</span>
              <span className="line2">Account & Lists</span>
            </div>
            <div className="nav-item">
              <span className="line1">Returns</span>
              <span className="line2">& Orders</span>
            </div>
            <div className="nav-cart" onClick={() => setView('cart')}>
              <div className="cart-count-badge">{totalItems}</div>
              <span className="cart-icon" style={{fontSize: '24px'}}>🛒</span>
              <span className="cart-text">Cart</span>
            </div>
          </div>
        </div>

        {/* Amazon Bottom Nav */}
        <div className="nav-bottom">
          <ul>
            <li className="all-menu">☰ All</li>
            <li onClick={() => setView('landing')}>Fresh</li>
            <li>Today's Deals</li>
            <li onClick={() => setView('products')}>Plants Collection</li>
            <li>Organic Fertilizers</li>
            <li>Garden Tools</li>
          </ul>
          <div className="nav-promo-banner">
             Green Deals | Shop Now
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      {view === 'landing' ? (
        <>
          {/* Hero Slider Section */}
          <header 
            className="hero-section" 
            style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${slides[currentSlide].image})` }}
          >
            <div className="hero-content">
              <h1>{slides[currentSlide].title}</h1>
              <p>{slides[currentSlide].subtitle}</p>
              <button className="shop-now-btn" onClick={() => setView('products')}>
                GET STARTED
              </button>
              
              <div className="slider-dots">
                {slides.map((_, index) => (
                  <span 
                    key={index} 
                    className={`dot ${index === currentSlide ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(index)}
                  ></span>
                ))}
              </div>
            </div>
          </header>

          <div className="container">
            <AboutUs />
          </div>
        </>
      ) : view === 'products' ? (
        <div className="container" style={{ marginTop: '20px' }}>
          <ProductList />
          <div style={{ textAlign: 'center', margin: '40px 0' }}>
            <button className="shop-now-btn" onClick={() => setView('landing')}>
              Back to Home
            </button>
          </div>
        </div>
      ) : (
        /* Cart View Placeholder (Task 7 will go here) */
        <div className="container" style={{ textAlign: 'center', minHeight: '60vh', padding: '100px' }}>
          <h2>Your Shopping Cart</h2>
          <p>This section is under maintenance. Coming Soon!</p>
          <button className="shop-now-btn" onClick={() => setView('products')}>Continue Shopping</button>
        </div>
      )}

      {/* Simple Classic Footer */}
      <footer className="footer-classic">
        <div className="footer-container">
          <p>© 2026 Paradise Nursery. All Rights Reserved.</p>
          <p>Developed with ❤️ by <span className="dev-name">ADARSH</span></p>
        </div>
      </footer>
    </div>
  );
}

export default App;