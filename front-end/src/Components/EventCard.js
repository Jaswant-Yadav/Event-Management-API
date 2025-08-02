
import React from 'react';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: 10, marginBottom: 10 }} className='eventCard'>
      <h3>{event.title}</h3>
      <p><strong>Event Id:</strong>{event.id}</p>
      <p><strong>Date:</strong> {new Date(event.date_time).toLocaleString()}</p>
      <p><strong>Location:</strong> {event.location}</p>
      <p><strong>Capacity:</strong> {event.capacity}</p>
      <Link to={`/event/${event.id}`}>Details</Link>
      {' | '}
      <Link to={`/register/${event.id}`}>Register</Link>
    </div>
  );
};

export default EventCard;
