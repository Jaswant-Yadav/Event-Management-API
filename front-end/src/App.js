import React from 'react';
import { Routes, Route, Link, BrowserRouter } from 'react-router-dom';
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import RegisterForm from './pages/RegisterForm';
import CreateEvent from './pages/CreateEvent';
import EventRegistrations from './pages/EventRegistrations';
import './App.css';

const App = () => {
  return (
    <BrowserRouter>
    <div className='menu'>
      <h1>🎉 Event Manager</h1>
      <nav>
        <Link to="/">Home</Link> | <Link to="/create">Create Event</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/event/:id" element={<EventDetails />} />
        <Route path="/register/:id" element={<RegisterForm />} />
        <Route path="/create" element={<CreateEvent />} />
         <Route path="/events/:id/registrations" element={
          ({ match }) => <EventRegistrations eventId={match.params.id} />
        } />
      </Routes>
    </div>
    </BrowserRouter>
  );
};

export default App;
