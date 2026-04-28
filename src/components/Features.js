import React from 'react';

function Features() {
  const items = [
    { id: 1, title: 'Fresh Daily Delivery', copy: 'Picked fresh from local farms' },
    { id: 2, title: 'Organic Certified', copy: '100% natural and pesticide-free' },
    { id: 3, title: 'Fast Shipping', copy: 'Same day delivery available' },
  ];

  return (
    <section className="features">
      <div className="features-inner">
        {items.map(it => (
          <div key={it.id} className="feature">
            <div className="feat-icon">🌱</div>
            <div className="feat-body">
              <div className="feat-title">{it.title}</div>
              <div className="feat-copy">{it.copy}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;

