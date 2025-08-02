import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch(`https://backend-event-nr5q.onrender.com/events/${id}`)
      .then(res => res.json())
      .then(setEvent)
      .catch(err => console.error('Failed to fetch event:', err));

    fetch(`https://backend-event-nr5q.onrender.com/users/${id}/users`)
      .then(res => res.json())
      .then(data => setRegisteredUsers(data || []))
      .catch(err => console.error('Failed to fetch users:', err));

    fetch(`https://backend-event-nr5q.onrender.com/events/${id}/stats`)
      .then(res => res.json())
      .then(setStats)
      .catch(err => console.error('Failed to fetch stats:', err));
  }, [id]);

  const handleCancel = async (userId) => {
    const res = await fetch(`https://backend-event-nr5q.onrender.com/events/${id}/cancel/${userId}`, {
      method: 'DELETE',
    });

    const data = await res.json();

    if (res.ok) {
      alert('Registration canceled');
      fetch(`https://backend-event-nr5q.onrender.com/users/${id}/users`)
        .then(res => res.json())
        .then(data => setRegisteredUsers(data || []));
    } else {
      alert(data.message || 'Failed to cancel');
    }
  };

  if (!event) return <p>Loading...</p>;

  return (
    <div className='event-details'>
      <h2>{event.title}</h2>
      <p><strong>Date & Time: </strong>{new Date(event.date_time).toLocaleString()}</p>
      <p><strong>Location:</strong> {event.location}</p>
      <p><strong>Capacity:</strong> {event.capacity}</p>
      <p><strong>Total Registrations:</strong> {registeredUsers.length}</p>

      {stats && (
        <div>
          <h4>📊 Event Stats:</h4>
          <ul>
            <li>Total Registrations: {stats.totalRegistrations}</li>
            <li>Remaining Capacity: {stats.remainingCapacity}</li>
            <li>Capacity Used: {stats.percentageUsed}%</li>
          </ul>
        </div>
      )}

      <h4>✅ Registered Users:</h4>
      <ul>
        {Array.isArray(registeredUsers) && registeredUsers.map(user => (
          <li key={user.id}>
           <strong>User Id :</strong> {user.id}
            <strong>Name : </strong>{user.name}<br />
            <strong>Email :</strong> ({user.email})
            <button style={{ marginLeft: 10 }} onClick={() => handleCancel(user.id)}>
              Cancel
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EventDetails;
