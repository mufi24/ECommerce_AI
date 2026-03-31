import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Payment = ({ cart, clearCart }) => {
  const navigate = useNavigate();
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  
  const handlePayment = (e) => {
    e.preventDefault();
    alert("Payment Successful!");
    clearCart();
    navigate('/track');
  };

  const styles = {
    container: { maxWidth: '600px', margin: '50px auto', padding: '30px', backgroundColor: 'white', borderRadius: '8px' },
    row: { display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee' },
    input: { width: '100%', padding: '12px', margin: '10px 0', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' },
    payBtn: { width: '100%', padding: '15px', backgroundColor: '#131921', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }
  };

  return (
    <div style={styles.container}>
      <h2>Checkout</h2>
      <div style={{ marginBottom: '20px' }}>
        {cart.map(item => (
          <div key={item.id} style={styles.row}>
            <span>{item.name} (x{item.quantity})</span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div style={{ ...styles.row, fontWeight: 'bold', border: 'none', fontSize: '20px' }}>
          <span>Order Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <form onSubmit={handlePayment}>
        <h3>Payment Details</h3>
        <input style={styles.input} type="text" placeholder="Cardholder Name" required />
        <input style={styles.input} type="text" placeholder="Card Number (Mock)" required />
        <div style={{ display: 'flex', gap: '10px' }}>
          <input style={styles.input} type="text" placeholder="MM/YY" required />
          <input style={styles.input} type="text" placeholder="CVV" required />
        </div>
        <button type="submit" style={styles.payBtn}>Pay Now</button>
      </form>
    </div>
  );
};

export default Payment;