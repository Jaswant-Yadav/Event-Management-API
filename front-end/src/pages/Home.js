import React, { useEffect, useState } from 'react';
import EventCard from '../Components/EventCard';

const Home = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch('https://backend-event-nr5q.onrender.com/events/upcoming')
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className='home'>
      <h2>Upcoming Events</h2>
      {events.length === 0 ? (
        <p>No upcoming events.</p>
      ) : (
        <div className="event-list">
          {events.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
