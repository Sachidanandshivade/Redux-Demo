import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart, toggleCart } from '../store/slices/cartSlice';
import { selectCartItems, selectCartTotal } from '../store/selectors/cartSelectors';

const ShoppingCart = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity === 0) {
      dispatch(removeFromCart(id));
    } else {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleCloseCart = () => {
    dispatch(toggleCart());
  };

  if (items.length === 0) {
    return (
      <div style={styles.cartOverlay}>
        <div style={styles.cartPanel}>
          <div style={styles.cartHeader}>
            <h2>Shopping Cart</h2>
            <button onClick={handleCloseCart} style={styles.closeButton}>×</button>
          </div>
          <div style={styles.emptyCart}>
            <p>Your cart is empty</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.cartOverlay}>
      <div style={styles.cartPanel}>
        <div style={styles.cartHeader}>
          <h2>Shopping Cart ({items.length} items)</h2>
          <button onClick={handleCloseCart} style={styles.closeButton}>×</button>
        </div>
        
        <div style={styles.cartItems}>
          {items.map(item => (
            <div key={item.id} style={styles.cartItem}>
              <img src={item.image} alt={item.title} style={styles.cartItemImage} />
              <div style={styles.cartItemDetails}>
                <h4 style={styles.cartItemTitle}>{item.title}</h4>
                <p style={styles.cartItemPrice}>${item.price}</p>
                <div style={styles.quantityControls}>
                  <button 
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    style={styles.quantityButton}
                  >
                    -
                  </button>
                  <span style={styles.quantity}>{item.quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    style={styles.quantityButton}
                  >
                    +
                  </button>
                </div>
              </div>
              <button 
                onClick={() => dispatch(removeFromCart(item.id))}
                style={styles.removeButton}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        
        <div style={styles.cartFooter}>
          <div style={styles.cartTotal}>
            <strong>Total: ${total.toFixed(2)}</strong>
          </div>
          <div style={styles.cartActions}>
            <button 
              onClick={() => dispatch(clearCart())}
              style={styles.clearButton}
            >
              Clear Cart
            </button>
            <button style={styles.checkoutButton}>
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  cartOverlay: {
    position: 'fixed',
    top: 0,
    right: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'flex-end',
    zIndex: 1000,
  },
  cartPanel: {
    width: '400px',
    height: '100%',
    backgroundColor: 'white',
    display: 'flex',
    flexDirection: 'column',
  },
  cartHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    borderBottom: '1px solid #ddd',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
  },
  emptyCart: {
    padding: '2rem',
    textAlign: 'center',
  },
  cartItems: {
    flex: 1,
    overflowY: 'auto',
    padding: '1rem',
  },
  cartItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '1rem 0',
    borderBottom: '1px solid #eee',
  },
  cartItemImage: {
    width: '60px',
    height: '60px',
    objectFit: 'contain',
    marginRight: '1rem',
  },
  cartItemDetails: {
    flex: 1,
  },
  cartItemTitle: {
    fontSize: '0.9rem',
    margin: '0 0 0.5rem 0',
  },
  cartItemPrice: {
    margin: '0 0 0.5rem 0',
    fontWeight: 'bold',
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  quantityButton: {
    width: '30px',
    height: '30px',
    border: '1px solid #ddd',
    background: 'white',
    cursor: 'pointer',
  },
  quantity: {
    padding: '0 0.5rem',
  },
  removeButton: {
    background: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.5rem',
    cursor: 'pointer',
    borderRadius: '4px',
  },
  cartFooter: {
    padding: '1rem',
    borderTop: '1px solid #ddd',
  },
  cartTotal: {
    fontSize: '1.2rem',
    marginBottom: '1rem',
    textAlign: 'center',
  },
  cartActions: {
    display: 'flex',
    gap: '1rem',
  },
  clearButton: {
    flex: 1,
    padding: '0.75rem',
    background: '#95a5a6',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  checkoutButton: {
    flex: 1,
    padding: '0.75rem',
    background: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default ShoppingCart;