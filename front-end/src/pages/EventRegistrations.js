import React, { useEffect, useState } from 'react';

const EventRegistrations = ({ eventId }) => {
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [cancelledUsers, setCancelledUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`https://backend-event-nr5q.onrender.com/events/${eventId}/registrations`)
      .then(res => res.json())
      .then(data => setRegisteredUsers(data))
      .catch(() => setError('Failed to load registered users.'));

    fetch(`https://backend-event-nr5q.onrender.com/events/${eventId}/cancellations`)
      .then(res => res.json())
      .then(data => setCancelledUsers(data))
      .catch(() => setError('Failed to load cancelled users.'));
  }, [eventId]);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Registrations for Event #{eventId}</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <h3>✅ Registered Users</h3>
      {registeredUsers.length === 0 ? (
        <p>No users currently registered.</p>
      ) : (
        <ul>
          {registeredUsers.map(user => (
            <li key={user.id}>
              {user.name} ({user.email})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EventRegistrations;
