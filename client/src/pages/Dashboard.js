import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import Layout from '../components/Layout';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPets() {
      try {
        const token = localStorage.getItem('token');
        const res = await api.get('/pets', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPets(res.data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch pets', err);
        setLoading(false);
      }
    }
    fetchPets();
  }, []);

  return (
    <Layout>
      <h2>My Pets</h2>
      <Link to="/add-pet" className="btn">
        ➕ Add New Pet
      </Link>

      {loading ? (
        <p>Loading...</p>
      ) : pets.length === 0 ? (
        <p>You haven't added any pets yet.</p>
      ) : (
        <ul className="pet-list">
          {pets.map((pet) => (
            <li key={pet._id} className="pet-card">
              <strong>{pet.name}</strong> <br />
              {pet.breed} <br />
              Age: {pet.age}
            </li>
          ))}
        </ul>
      )}
    </Layout>
  );
};

export default Dashboard;
