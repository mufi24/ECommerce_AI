import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ cartCount, searchTerm, setSearchTerm }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('currentUser'));

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const styles = {
    nav: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1rem 5%',
      backgroundColor: '#131921',
      color: 'white',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    },
    logo: { fontSize: '1.5rem', fontWeight: 'bold', color: '#febd69', textDecoration: 'none' },
    search: { flex: 1, margin: '0 2rem', padding: '0.5rem', borderRadius: '4px', border: 'none' },
    links: { display: 'flex', gap: '1.5rem', alignItems: 'center' },
    cartBtn: { position: 'relative', textDecoration: 'none', color: 'white' },
    badge: {
      position: 'absolute',
      top: '-10px',
      right: '-10px',
      backgroundColor: '#febd69',
      color: '#131921',
      borderRadius: '50%',
      padding: '2px 6px',
      fontSize: '12px'
    },
    logout: { background: 'none', border: '1px solid white', color: 'white', cursor: 'pointer', padding: '5px 10px', borderRadius: '4px' }
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>M-SHOP</Link>
      <input 
        type="text" 
        placeholder="Search products..." 
        style={styles.search} 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div style={styles.links}>
        {!user ? (
          <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
        ) : (
          <>
            <span>Hello, {user.name}</span>
            <Link to="/cart" style={styles.cartBtn}>
              Cart <span style={styles.badge}>{cartCount}</span>
            </Link>
            <button onClick={handleLogout} style={styles.logout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;