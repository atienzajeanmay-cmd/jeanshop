import React from 'react';

function DealOfWeek({ onShopDeal }) {
  return (
    <section className="deal-week">
      <div className="deal-inner">
        <div className="deal-content">
          <div className="eyebrow small">DEAL OF THE WEEK</div>
          <h3 className="deal-title">Fresh Mango Season Special - 30% Off</h3>
          <p className="deal-copy">
            Sweet, juicy mangoes from local farms. Limited time offer - get them while they're in season!
          </p>
          <button className="btn-primary" onClick={onShopDeal}>Shop Deal</button>
        </div>
        <div className="deal-media">
          <img
            src="https://images.unsplash.com/photo-1553279768-865429fa0078?w=400"
            alt="Fresh Mangoes Deal"
          />
        </div>
      </div>
    </section>
  );
}

export default DealOfWeek;

