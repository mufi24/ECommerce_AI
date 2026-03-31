import React, { useState, useEffect } from 'react';

const OrderTracking = () => {
  const [step, setStep] = useState(0);
  const stages = ["Ordered", "Shipped", "Out for Delivery", "Delivered"];

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(prev => (prev < 3 ? prev + 1 : prev));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const styles = {
    container: { padding: '3rem 5%', textAlign: 'center' },
    stepper: { display: 'flex', justifyContent: 'space-between', maxWidth: '600px', margin: '50px auto', position: 'relative' },
    stepIcon: (active) => ({
      width: '40px', height: '40px', borderRadius: '50%', backgroundColor: active ? '#4CAF50' : '#ddd',
      color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.5s'
    })
  };

  return (
    <div style={styles.container}>
      <h2>Track Your Order #ORD-9921</h2>
      <div style={styles.stepper}>
        {stages.map((s, idx) => (
          <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
            <div style={styles.stepIcon(idx <= step)}>{idx + 1}</div>
            <p style={{ fontSize: '12px', fontWeight: idx === step ? 'bold' : 'normal' }}>{s}</p>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '30px', padding: '20px', border: '1px solid #eee' }}>
        <h3>Status: <span style={{ color: '#4CAF50' }}>{stages[step]}</span></h3>
        <p>Your package is {stages[step].toLowerCase()} and will arrive soon.</p>
      </div>
    </div>
  );
};
export default OrderTracking;