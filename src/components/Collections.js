import React from 'react';

function Collections({ onShop }) {
  return (
    <section className="collections">
      <div className="collection-grid">
        <div className="card large">
          <div className="card-media">
            <img
              src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=400"
              alt="Fresh Vegetables"
            />
          </div>
          <div className="card-body">
            <h3>FRESH VEGETABLES</h3>
            <button className="btn-ghost" onClick={() => onShop('vegetables')}>
              Shop
            </button>
          </div>
        </div>
        <div className="right-grid">
          <div className="card small">
            <div className="card-body">
              <h4>TROPICAL FRUITS</h4>
              <button className="btn-ghost" onClick={() => onShop('fruits')}>
                Shop
              </button>
            </div>
            <div className="card-media small">
              <img
                src="https://images.unsplash.com/photo-1519996529931-28324d5a630e?w=300"
                alt="Tropical Fruits"
              />
            </div>
          </div>
          <div className="card stacked">
            <div className="card small media-small">
              <img
                src="https://images.unsplash.com/photo-1557800636-894a64c1696f?w=200"
                alt="Organic Produce"
              />
              ORGANIC PRODUCE
            </div>
            <div className="card small media-small">
              <img
                src="https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?w=200"
                alt="Seasonal Specials"
              />
              SEASONAL SPECIALS
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Collections;

