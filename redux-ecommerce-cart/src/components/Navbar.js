import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleCart } from '../store/slices/cartSlice';
import { selectCartItemsCount } from '../store/selectors/cartSelectors';
import { login, logout } from '../store/slices/userSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const cartItemsCount = useSelector(selectCartItemsCount);
  const { isLoggedIn } = useSelector(state => state.user);

  const handleLogin = () => {
    dispatch(login({
      id: 1,
      name: 'John Doe',
      email: 'john@example.com'
    }));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>Redux Store</div>
      
      <div style={styles.navItems}>
        <button 
          onClick={() => dispatch(toggleCart())}
          style={styles.cartButton}
        >
          Cart ({cartItemsCount})
        </button>
        
        {isLoggedIn ? (
          <button onClick={handleLogout} style={styles.authButton}>
            Logout
          </button>
        ) : (
          <button onClick={handleLogin} style={styles.authButton}>
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: '#2c3e50',
    color: 'white',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
  },
  navItems: {
    display: 'flex',
    gap: '1rem',
  },
  cartButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  authButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default Navbar;