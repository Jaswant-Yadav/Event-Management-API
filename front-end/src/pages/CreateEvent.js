import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateEvent = () => {
  const [title, setTitle] = useState('');
  const [datetime, setDatetime] = useState('');
  const [location, setLocation] = useState('');
  const [capacity, setCapacity] = useState('');
  const navigate =useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title,
      datetime,
      location,
      capacity: parseInt(capacity), 
    };

    try {
      const res = await fetch('https://backend-event-nr5q.onrender.com/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const error = await res.json();
        console.error('Error creating event:', error.message);
        alert(`Error: ${error.message}`);
        return;
      }

      const data = await res.json();
      alert('Event created! ID: ' + data.eventId);
      navigate('/')
    } catch (err) {
      console.error('Request failed:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className='create-event'>
      <input
        placeholder="Event Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="datetime-local"
        value={datetime}
        onChange={(e) => setDatetime(e.target.value)}
        required
      />
      <input
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Capacity"
        value={capacity}
        onChange={(e) => setCapacity(e.target.value)}
        required
      />
      <button type="submit">Create a new Event</button>
    </form>
  );
};

export default CreateEvent;
