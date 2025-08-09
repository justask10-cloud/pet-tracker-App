import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import Layout from '../components/Layout';

const samplePetsWithImages = [
  {
    _id: '1',
    name: 'Buddy',
    breed: 'Golden Retriever',
    age: 3,
    imageUrl:
      'https://images.dog.ceo/breeds/retriever-golden/n02099601_3004.jpg',
  },
  {
    _id: '2',
    name: 'Mittens',
    breed: 'Siamese Cat',
    age: 2,
    imageUrl:
      'https://cdn2.thecatapi.com/images/MTY3ODIyMQ.jpg',
  },
  {
    _id: '3',
    name: 'Charlie',
    breed: 'Beagle',
    age: 4,
    imageUrl:
      'https://images.dog.ceo/breeds/beagle/n02088364_11136.jpg',
  },
];

const Home = ({ user, onLogout }) => {
  const [pets, setPets] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchPets = async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Please log in to view pets.');
        setPets(samplePetsWithImages); // Show sample pets if not logged in
        setLoading(false);
        return;
      }

      const res = await api.get('/pets', {
        headers: { Authorization: `Bearer ${token}` },
      });

      // If backend returns pets without images, fallback to sample images
      const petsWithImages = res.data.map(pet => ({
        ...pet,
        imageUrl:
          pet.imageUrl ||
          samplePetsWithImages.find((p) => p._id === pet._id)?.imageUrl ||
          'https://via.placeholder.com/220x140?text=No+Image',
      }));

      setPets(petsWithImages);
    } catch (err) {
      console.error(err);
      setError('Could not fetch pets. Try again later.');
      setPets(samplePetsWithImages); // Show sample pets on error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPets();
  }, []);

  return (
    <Layout user={user} onLogout={onLogout}>
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '2rem 1rem' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
          Welcome to the Pet Tracker App 🐶🐱
        </h1>
        <p
          style={{
            textAlign: 'center',
            color: '#555',
            marginBottom: '2rem',
            fontSize: '1.1rem',
          }}
        >
          Track your pets’ health, appointments, and records with ease.
        </p>

        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <button
            onClick={fetchPets}
            disabled={loading}
            style={{
              backgroundColor: '#007bff',
              color: '#fff',
              border: 'none',
              padding: '0.5rem 1.25rem',
              fontSize: '1rem',
              borderRadius: 4,
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1,
              transition: 'background-color 0.3s ease',
            }}
          >
            {loading ? 'Loading...' : 'Refresh Pets'}
          </button>
        </div>

        {error && (
          <p
            style={{
              color: '#d9534f',
              textAlign: 'center',
              marginBottom: '1.5rem',
              fontWeight: 'bold',
            }}
          >
            {error}
          </p>
        )}

        <section>
          <h2
            style={{
              borderBottom: '2px solid #007bff',
              paddingBottom: '0.25rem',
              marginBottom: '1rem',
            }}
          >
            Available Pets
          </h2>

          {loading && pets.length === 0 ? (
            <p style={{ textAlign: 'center' }}>Loading pets...</p>
          ) : pets.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#777' }}>No pets found.</p>
          ) : (
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '1rem',
              }}
            >
              {pets.map(({ _id, name, breed, age, imageUrl }) => (
                <li
                  key={_id}
                  style={{
                    border: '1px solid #ddd',
                    borderRadius: 8,
                    padding: '1rem',
                    backgroundColor: '#fafafa',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: 140,
                      borderRadius: 8,
                      backgroundColor: '#e0e0e0',
                      marginBottom: 12,
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={imageUrl}
                      alt={name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <strong
                    style={{ display: 'block', fontSize: '1.1rem', marginBottom: 8 }}
                  >
                    {name}
                  </strong>
                  <p style={{ margin: '4px 0' }}>Breed: {breed}</p>
                  <p style={{ margin: '4px 0' }}>
                    Age: {age} {age === 1 ? 'year' : 'years'}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </Layout>
  );
};

export default Home;
