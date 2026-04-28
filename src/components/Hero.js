import React from 'react';

function Hero({ onShopNow }) {
  return (
    <section className="hero">
      <div className="hero-inner">
        <aside className="social-col">
          <div className="social">f</div>
          <div className="social">in</div>
          <div className="social">t</div>
        </aside>
        <div className="hero-content">
          <div className="eyebrow">FRESH DAILY</div>
          <h1 className="hero-title">Gulayan ng Bayan - Fresh Vegetables & Fruits</h1>
          <p className="hero-copy">
            Discover the freshest produce from local farms. Organic vegetables and tropical fruits delivered to your doorstep.
          </p>
          <button className="btn-primary" onClick={onShopNow}>Shop Now</button>
          <div className="dots">
            <span className="dot active"></span>
            <span className="dot"></span>
          </div>
        </div>
        <div className="hero-media">
          <img
            src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=600"
            alt="Fresh Produce Basket"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;

