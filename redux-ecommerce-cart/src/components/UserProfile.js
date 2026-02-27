import React from 'react';
import { useSelector } from 'react-redux';

const UserProfile = () => {
  const { userInfo } = useSelector(state => state.user);

  if (!userInfo) return null;

  return (
    <div style={styles.container}>
      <h3>User Profile</h3>
      <div style={styles.profileInfo}>
        <p><strong>Name:</strong> {userInfo.name}</p>
        <p><strong>Email:</strong> {userInfo.email}</p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '1rem',
    margin: '1rem',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    border: '1px solid #dee2e6',
  },
  profileInfo: {
    marginTop: '0.5rem',
  },
};

export default UserProfile;