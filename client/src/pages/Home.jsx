import React, { useState, useRef } from 'react';
import { products } from '../data/products';
import { useNavigate } from 'react-router-dom';

const Home = ({ searchTerm }) => {
  const [category, setCategory] = useState('All');
  const navigate = useNavigate();
  const productsRef = useRef(null);

  const filtered = products.filter(p => 
    (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const styles = {
    hero: {
      height: '85vh',
      width: '100%',
      position: 'relative',
      backgroundImage: 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url("https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      textAlign: 'center',
      overflow: 'hidden'
    },
    heroTitle: {
      fontSize: '4.5rem',
      fontWeight: '800',
      marginBottom: '10px',
      animation: 'slideUp 1.2s ease-out forwards',
      letterSpacing: '-1px'
    },
    heroSub: {
      fontSize: '1.5rem',
      marginBottom: '30px',
      opacity: 0,
      animation: 'fadeIn 1.5s ease-out 0.5s forwards'
    },
    shopBtn: {
      padding: '18px 40px',
      fontSize: '1.2rem',
      backgroundColor: '#febd69',
      color: '#131921',
      border: 'none',
      borderRadius: '50px',
      cursor: 'pointer',
      fontWeight: 'bold',
      transition: 'all 0.3s ease',
      animation: 'pulse 2s infinite',
      boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
    },
    container: { padding: '40px 5%' },
    categoryNav: {
      display: 'flex',
      justifyContent: 'center',
      gap: '15px',
      marginBottom: '40px',
      flexWrap: 'wrap'
    },
    catPill: (active) => ({
      padding: '10px 25px',
      borderRadius: '25px',
      cursor: 'pointer',
      backgroundColor: active ? '#131921' : 'white',
      color: active ? 'white' : '#131921',
      border: '1px solid #131921',
      transition: '0.3s',
      fontWeight: '600'
    }),
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '30px'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '15px',
      overflow: 'hidden',
      boxShadow: '0 10px 20px rgba(0,0,0,0.05)',
      transition: 'transform 0.3s ease, boxShadow 0.3s ease',
      cursor: 'pointer',
      position: 'relative'
    },
    imgContainer: { overflow: 'hidden', height: '280px' },
    cardImg: { 
      width: '100%', 
      height: '100%', 
      objectFit: 'cover', 
      transition: 'transform 0.5s ease' 
    },
    cardContent: { padding: '20px' },
    priceTag: { fontSize: '1.4rem', fontWeight: 'bold', color: '#232f3e' }
  };

  const categories = ['All', 'Electronics', 'Fashion', 'Home', 'Sports', 'Books'];

  return (
    <div style={{ backgroundColor: '#f9f9f9' }}>
      {/* Keyframe Animations Injected via JS */}
      <style>
        {`
          @keyframes slideUp {
            from { transform: translateY(50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          @keyframes fadeIn {
            to { opacity: 1; }
          }
          @keyframes pulse {
            0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(254, 189, 105, 0.7); }
            70% { transform: scale(1.05); box-shadow: 0 0 0 15px rgba(254, 189, 105, 0); }
            100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(254, 189, 105, 0); }
          }
          .product-card:hover { transform: translateY(-10px); boxShadow: 0 15px 30px rgba(0,0,0,0.1); }
          .product-card:hover img { transform: scale(1.1); }
        `}
      </style>

      {/* Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>The Premium Collection</h1>
        <p style={styles.heroSub}>Discover curated excellence for your lifestyle.</p>
        <button 
          style={styles.shopBtn} 
          onClick={scrollToProducts}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          Shop Now
        </button>
      </div>

      <div ref={productsRef} style={styles.container}>
        {/* Category Navigation */}
        <div style={styles.categoryNav}>
          {categories.map(cat => (
            <div 
              key={cat} 
              style={styles.catPill(category === cat)}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </div>
          ))}
        </div>

        {/* Dynamic Grid */}
        <div style={styles.grid}>
          {filtered.map(product => (
            <div 
              key={product.id} 
              className="product-card" 
              style={styles.card}
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <div style={styles.imgContainer}>
                <img src={product.image} alt={product.name} style={styles.cardImg} />
              </div>
              <div style={styles.cardContent}>
                <span style={{ fontSize: '0.8rem', color: '#888', textTransform: 'uppercase' }}>{product.category}</span>
                <h3 style={{ margin: '10px 0', fontSize: '1.1rem', height: '45px', overflow: 'hidden' }}>{product.name}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={styles.priceTag}>${product.price.toFixed(2)}</span>
                  <button style={{ backgroundColor: '#131921', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '100px' }}>
            <h2>No products found matching your search.</h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;