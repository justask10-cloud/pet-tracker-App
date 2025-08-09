import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const PetForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pet, setPet] = useState({ name: '', breed: '', age: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      setLoading(true);
      api.get(`/pets/${id}`)
        .then(res => setPet(res.data))
        .catch(err => setError('Failed to load pet data.'))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e) => {
    setPet({ ...pet, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (id) {
        await api.put(`/pets/${id}`, pet);
      } else {
        await api.post('/pets', pet);
      }
      navigate('/dashboard');
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>{id ? 'Edit Pet' : 'Add New Pet'}</h2>

      {loading ? (
        <p style={styles.loading}>Loading pet details...</p>
      ) : (
        <form onSubmit={handleSubmit} style={styles.form}>
          {error && <p style={styles.error}>{error}</p>}

          <label style={styles.label}>
            Name:
            <input
              type="text"
              name="name"
              value={pet.name}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder="Enter pet's name"
            />
          </label>

          <label style={styles.label}>
            Breed:
            <input
              type="text"
              name="breed"
              value={pet.breed}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder="Enter breed"
            />
          </label>

          <label style={styles.label}>
            Age:
            <input
              type="number"
              name="age"
              value={pet.age}
              onChange={handleChange}
              required
              min="0"
              style={styles.input}
              placeholder="Enter age in years"
            />
          </label>

          <button type="submit" style={styles.button}>
            {id ? 'Update' : 'Create'}
          </button>
        </form>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: 400,
    margin: '2rem auto',
    padding: '1.5rem',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
    borderRadius: 8,
    backgroundColor: '#fff',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  title: {
    textAlign: 'center',
    marginBottom: '1.5rem',
    color: '#333',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  label: {
    fontWeight: '600',
    color: '#555',
    display: 'flex',
    flexDirection: 'column',
    fontSize: '1rem',
  },
  input: {
    marginTop: 6,
    padding: '8px 12px',
    fontSize: '1rem',
    borderRadius: 4,
    border: '1px solid #ccc',
    outlineColor: '#007bff',
  },
  button: {
    marginTop: '1rem',
    padding: '10px 0',
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#fff',
    backgroundColor: '#007bff',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  error: {
    color: '#d9534f',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  loading: {
    textAlign: 'center',
    color: '#777',
  },
};

export default PetForm;
