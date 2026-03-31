import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';

const ProductDetails = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2>Product not found</h2>;

  const styles = {
    container: { display: 'flex', gap: '40px', padding: '50px 10%', flexWrap: 'wrap' },
    image: { flex: '1', minWidth: '300px', height: '400px', objectFit: 'cover', borderRadius: '12px' },
    info: { flex: '1', minWidth: '300px' },
    price: { fontSize: '24px', fontWeight: 'bold', color: '#B12704' },
    btn: { padding: '15px 30px', backgroundColor: '#FFD814', border: 'none', borderRadius: '25px', cursor: 'pointer', fontWeight: 'bold', marginTop: '20px' }
  };

  return (
    <div style={styles.container}>
      <img src={product.image} alt={product.name} style={styles.image} />
      <div style={styles.info}>
        <h1>{product.name}</h1>
        <p style={{ color: '#555', lineHeight: '1.6' }}>{product.description}</p>
        <p style={styles.price}>${product.price.toFixed(2)}</p>
        <button style={styles.btn} onClick={() => addToCart(product)}>Add to Cart</button>
        <button onClick={() => navigate('/')} style={{ marginLeft: '10px', background: 'none', border: 'none', color: '#007185', cursor: 'pointer' }}>Back to shopping</button>
      </div>
    </div>
  );
};

export default ProductDetails;