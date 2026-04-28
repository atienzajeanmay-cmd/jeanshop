import React, { useState, forwardRef } from 'react';

const Products = forwardRef(function Products(_, ref) {
  const initial = new Array(8).fill(0).map((_, i) => ({
    id: i + 1,
    title: ['Fresh Tomatoes', 'Organic Carrots', 'Sweet Mangoes', 'Crisp Lettuce', 'Juicy Oranges', 'Green Bananas', 'Red Apples', 'Pineapples'][i],
    category: i < 4 ? 'Vegetables' : 'Fruits',
    price: [25, 30, 45, 20, 35, 15, 50, 60][i],
    reviews: Math.floor(Math.random() * 5000) + 100,
    image: [
      'https://images.unsplash.com/photo-1546470427-e9e826f7d9e7?w=300',
      'https://images.unsplash.com/photo-1582515073490-39981397c445?w=300',
      'https://images.unsplash.com/photo-1553279768-865429fa0078?w=300',
      'https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?w=300',
      'https://images.unsplash.com/photo-1557800636-894a64c1696f?w=300',
      'https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?w=300',
      'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300',
      'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=300'
    ][i],
  }));

  const [products, setProducts] = useState(initial);
  const [activeTab, setActiveTab] = useState('ALL');
  const [wishlist, setWishlist] = useState(new Set());

  function toggleWishlist(id) {
    setWishlist(prev => {
      const copy = new Set(prev);
      if (copy.has(id)) copy.delete(id);
      else copy.add(id);
      return copy;
    });
  }

  function loadMore() {
    const start = products.length + 1;
    const more = new Array(4).fill(0).map((_, i) => ({
      id: start + i,
      title: `Fresh Produce ${start + i}`,
      category: 'Produce',
      price: Math.floor(Math.random() * 50) + 20,
      reviews: Math.floor(Math.random() * 5000) + 50,
      image: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=300',
    }));
    setProducts(p => p.concat(more));
  }

  function filtered() {
    if (activeTab === 'ALL') return products;
    if (activeTab === 'VEGETABLES') return products.filter(p => p.category === 'Vegetables');
    if (activeTab === 'FRUITS') return products.filter(p => p.category === 'Fruits');
    if (activeTab === 'TOP RATED') return products.filter(p => p.reviews > 1000);
    return products;
  }

  return (
    <section className="products" ref={ref}>
      <div className="products-inner">
        <h2 className="products-title">OUR FRESH PRODUCTS</h2>
        <div className="products-tabs">
          {['ALL', 'VEGETABLES', 'FRUITS', 'TOP RATED'].map(tab => (
            <button
              key={tab}
              className={`tab ${tab === activeTab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filtered().map(p => (
            <div key={p.id} className="product-card">
              <div className="product-media">
                <img src={p.image} alt={p.title} />
              </div>
              <div className="product-meta">
                <div className="product-cat">{p.category}</div>
                <div className="wishlist" style={{ cursor: 'pointer' }} onClick={() => toggleWishlist(p.id)}>
                  {wishlist.has(p.id) ? '♥' : '♡'}
                </div>
              </div>
              <div className="product-title">{p.title}</div>
              <div className="product-bottom">
                <div className="product-reviews">
                  ★★★★★ <span className="rev-count">{(p.reviews / 1000).toFixed(1)}k reviews</span>
                </div>
                <div className="product-price">₱{p.price}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="products-footer">
          <button className="btn-primary" onClick={loadMore}>Load More</button>
        </div>
      </div>
    </section>
  );
});

export default Products;

