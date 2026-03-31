import React from 'react';
import { useNavigate } from 'react-router-dom';

const Cart = ({ cart, setCart }) => {
  const navigate = useNavigate();
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const updateQty = (id, delta) => {
    const newCart = cart.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    );
    setCart(newCart);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const styles = {
    container: { padding: '2rem 5%' },
    item: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ddd', padding: '1rem 0' },
    checkout: { marginTop: '2rem', textAlign: 'right', padding: '20px', backgroundColor: '#f7f7f7' }
  };

  return (
    <div style={styles.container}>
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? <p>Your cart is empty.</p> : (
        <>
          {cart.map(item => (
            <div key={item.id} style={styles.item}>
              <div style={{ display: 'flex', gap: '20px' }}>
                <img src={item.image} width="80" height="80" style={{ objectFit: 'cover' }} alt="" />
                <div>
                  <h4>{item.name}</h4>
                  <button onClick={() => removeFromCart(item.id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Remove</button>
                </div>
              </div>
              <div>
                <button onClick={() => updateQty(item.id, -1)}>-</button>
                <span style={{ margin: '0 10px' }}>{item.quantity}</span>
                <button onClick={() => updateQty(item.id, 1)}>+</button>
              </div>
              <p>${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
          <div style={styles.checkout}>
            <h3>Total: ${total.toFixed(2)}</h3>
            <button onClick={() => navigate('/payment')} style={{ padding: '10px 20px', backgroundColor: '#febd69', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}>
              Proceed to Payment
            </button>
          </div>
        </>
      )}
    </div>
  );
};
export default Cart;