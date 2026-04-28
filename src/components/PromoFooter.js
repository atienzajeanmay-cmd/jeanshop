import React, { useState } from 'react';

function PromoFooter({ onSubscribe }) {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  function subscribe() {
    if (!email || !email.includes('@')) {
      setMsg('Please enter a valid email');
      return;
    }
    setMsg('Thanks! Subscribed.');
    onSubscribe && onSubscribe(email);
  }

  return (
    <footer className="promo-footer">
      <div className="promo-inner">
        <div className="promo-left">
          <div className="promo-media">
            <img
              src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=200"
              alt="Gulayan ng Bayan"
            />
          </div>
          <div className="promo-info">
            <h4>Gulayan ng Bayan</h4>
            <p>Fresh vegetables and fruits from local farms. Supporting Filipino agriculture.</p>
            <div className="social-dots">●●●●</div>
          </div>
        </div>
        <div className="promo-columns">
          <div className="col">
            <h5>Shop</h5>
            <ul>
              <li>Vegetables</li>
              <li>Fruits</li>
              <li>Organic</li>
            </ul>
          </div>
          <div className="col">
            <h5>Company</h5>
            <ul>
              <li>About</li>
              <li>Farms</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="col">
            <h5>Support</h5>
            <ul>
              <li>Help Center</li>
              <li>Delivery</li>
              <li>Returns</li>
            </ul>
          </div>
          <div className="col cta">
            <h5>Subscribe</h5>
            <input
              className="sub-input"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Email address"
            />
            <button className="btn-primary" onClick={subscribe}>Subscribe</button>
            {msg && <div style={{ marginTop: 8, color: '#444' }}>{msg}</div>}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default PromoFooter;

