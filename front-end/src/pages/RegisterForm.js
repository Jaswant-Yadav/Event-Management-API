import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const RegisterForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
   const { id } = useParams();
   const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      setStatus('error');
      setMessage('Please fill all fields');
      return;
    }

    try {
      const res = await fetch(`https://backend-event-nr5q.onrender.com/events/${id}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setMessage(data.message);
        setFormData({ name: '', email: '' });
        alert("Sucessfully Register")
        navigate('/')
      } else {
        setStatus('error');
        setMessage(data.message || 'Registration failed');
      }
    } catch (err) {
      setStatus('error');
      setMessage('Network error. Try again later.');
    }
  };

  return (
    <div className='register-form'>
      <h2>Register for Event</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label><br />
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
          /><br />
        </div>
        <div>
          <label>Email:</label><br />
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          /><br />
        </div>
        <button type="submit" style={{ marginTop: '10px' }}>Register</button>
      </form>

      {message && (
        <p style={{ color: status === 'error' ? 'red' : 'green', marginTop: '10px' }}>
          {message}
        </p>
      )}
    </div>
  );
};

export default RegisterForm;
