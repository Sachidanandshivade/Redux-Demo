import React from 'react';
import { Provider, useSelector } from 'react-redux';
import { store } from './store';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart';
import UserProfile from './components/UserProfile';


const AppContent = () => {
  const { isOpen: isCartOpen } = useSelector(state => state.cart);
  const { isLoggedIn } = useSelector(state => state.user);

  return (
    <div className="App">
      <Navbar />
      
      <main style={styles.main}>
        {isLoggedIn && <UserProfile />}
        <ProductList />
      </main>
      
      {isCartOpen && <ShoppingCart />}
    </div>
  );
};

const App = () => (
  <Provider store={store}>
    <AppContent />
  </Provider>
);

const styles = {
  main: {
    minHeight: 'calc(100vh - 80px)',
    backgroundColor: '#f5f5f5',
  },
};

export default App;