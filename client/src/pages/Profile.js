import React, { useEffect, useState } from 'react';
import api from '../utils/api';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await api.get('/users/profile');
        setUser(res.data);
      } catch (error) {
        console.error('Failed to fetch profile', error);
        setError('Failed to load profile. Please try again later.');
      }
    }
    fetchProfile();
  }, []);

  if (error)
    return <p style={styles.error}>{error}</p>;

  if (!user) return <p style={styles.loading}>Loading profile...</p>;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>My Profile</h2>

      <div style={styles.infoRow}>
        <span style={styles.label}>Username:</span>
        <span style={styles.value}>{user.username}</span>
      </div>

      <div style={styles.infoRow}>
        <span style={styles.label}>Email:</span>
        <span style={styles.value}>{user.email}</span>
      </div>

      {/* Add more profile fields here */}

    </div>
  );
};

const styles = {
  container: {
    maxWidth: 480,
    margin: '2rem auto',
    padding: '1.5rem 2rem',
    boxShadow: '0 0 12px rgba(0,0,0,0.1)',
    borderRadius: 8,
    backgroundColor: '#fff',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: '#333',
  },
  title: {
    textAlign: 'center',
    marginBottom: 24,
    fontWeight: '700',
    fontSize: '1.8rem',
    color: '#007bff',
  },
  infoRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0.5rem 0',
    borderBottom: '1px solid #eee',
    fontSize: '1.1rem',
  },
  label: {
    fontWeight: '600',
    color: '#555',
  },
  value: {
    fontWeight: '400',
    color: '#222',
  },
  loading: {
    textAlign: 'center',
    color: '#777',
    fontSize: '1.2rem',
  },
  error: {
    color: '#d9534f',
    textAlign: 'center',
    fontWeight: 'bold',
    marginTop: '2rem',
    fontSize: '1.1rem',
  },
};

export default Profile;
