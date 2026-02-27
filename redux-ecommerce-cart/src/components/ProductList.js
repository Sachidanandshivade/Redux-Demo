import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/slices/productSlice';
import { addToCart } from '../store/slices/cartSlice';

const ProductList = () => {
  const dispatch = useDispatch();
  const { items: products, loading, error } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return (
      <div style={styles.loading}>
        <h2>Loading products...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.error}>
        <h2>Error loading products</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Our Products</h2>
      <div style={styles.productsGrid}>
        {products.map(product => (
          <div key={product.id} style={styles.productCard}>
            <img 
              src={product.image} 
              alt={product.title}
              style={styles.productImage}
            />
            <div style={styles.productInfo}>
              <h3 style={styles.productTitle}>{product.title}</h3>
              <p style={styles.productPrice}>${product.price}</p>
              <p style={styles.productCategory}>{product.category}</p>
              <button 
                onClick={() => dispatch(addToCart(product))}
                style={styles.addButton}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  title: {
    textAlign: 'center',
    marginBottom: '2rem',
    color: '#2c3e50',
  },
  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '2rem',
  },
  productCard: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1rem',
    textAlign: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  productImage: {
    width: '200px',
    height: '200px',
    objectFit: 'contain',
    marginBottom: '1rem',
  },
  productInfo: {
    padding: '0 1rem',
  },
  productTitle: {
    fontSize: '1rem',
    height: '60px',
    overflow: 'hidden',
    marginBottom: '0.5rem',
  },
  productPrice: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#e74c3c',
    marginBottom: '0.5rem',
  },
  productCategory: {
    fontSize: '0.9rem',
    color: '#7f8c8d',
    marginBottom: '1rem',
    textTransform: 'capitalize',
  },
  addButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    width: '100%',
  },
  loading: {
    textAlign: 'center',
    padding: '2rem',
  },
  error: {
    textAlign: 'center',
    padding: '2rem',
    color: '#e74c3c',
  },
};

export default ProductList;