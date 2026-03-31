import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u) => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      navigate('/');
    } else {
      setError('Invalid email or password');
    }
  };

  const styles = {
    box: { maxWidth: '350px', margin: '80px auto', padding: '30px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: 'white' },
    input: { width: '100%', padding: '10px', margin: '10px 0', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' },
    btn: { width: '100%', padding: '10px', backgroundColor: '#FFD814', border: '1px solid #FCD200', borderRadius: '4px', cursor: 'pointer' }
  };

  return (
    <div style={styles.box}>
      <h2>Sign-In</h2>
      {error && <p style={{ color: 'red', fontSize: '13px' }}>{error}</p>}
      <form onSubmit={handleLogin}>
        <label>Email</label>
        <input style={styles.input} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label>Password</label>
        <input style={styles.input} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" style={styles.btn}>Sign In</button>
      </form>
      <p style={{ fontSize: '12px', marginTop: '15px' }}>New to M-Shop? <Link to="/signup">Create account</Link></p>
    </div>
  );
};

export default Login;