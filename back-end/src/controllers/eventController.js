const {
  createEvent,
  getEventWithRegistrations,
  getEventById,
  getUpcomingEvents,
} = require('../models/eventModel');

const {
  getUserById,
  getUserByEmail,
  createUser,
  registerUserForEvent,
  isUserRegistered,
  cancelRegistration,
  getRegistrationCount,
} = require('../models/userModel');

const sortEvents = require('../utils/sortEvents');

// 👉 Create Event
const handleCreateEvent = async (req, res) => {
  try {
    const { title, datetime, location, capacity } = req.body;

    if (!title || !datetime || !location || !capacity) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    if (capacity <= 0 || capacity > 1000) {
      return res.status(400).json({ message: 'Capacity must be between 1 and 1000.' });
    }

    const newEvent = await createEvent({ title, datetime, location, capacity });
    return res.status(201).json({ eventId: newEvent.id });
  } catch (err) {
    console.error('Error creating event:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// 👉 Get Event Details with Registered Users
const handleGetEventDetails = async (req, res) => {
  try {
    const eventId = req.params.id;
    const event = await getEventWithRegistrations(eventId);

    if (!event) return res.status(404).json({ message: 'Event not found.' });
    return res.json(event);
  } catch (err) {
    console.error('Error fetching event details:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// 👉 Register for Event
const handleRegister = async (req, res) => {
  try {
    const eventId = req.params.id;
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required.' });
    }

    const event = await getEventById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found.' });

    const now = new Date();
    const eventTime = new Date(event.datetime);
    if (eventTime <= now) {
      return res.status(400).json({ message: 'Cannot register for past events.' });
    }

    // Check if user exists
    let user = await getUserByEmail(email);
    if (!user) {
      user = await createUser(name, email);
    }

    const alreadyRegistered = await isUserRegistered(user.id, eventId);
    if (alreadyRegistered) {
      return res.status(409).json({ message: 'You have already registered for this event.' });
    }

    const currentCount = await getRegistrationCount(eventId);
    if (currentCount >= event.capacity) {
      return res.status(400).json({ message: 'Event is full.' });
    }

    await registerUserForEvent(user.id, eventId);
    return res.status(200).json({ message: 'Successfully registered.' });

  } catch (err) {
    console.error('Registration error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// 👉 Cancel Registration
const handleCancel = async (req, res) => {
  try {
    const eventId = req.params.id;
    const userId = req.params.userId;

    const success = await cancelRegistration(userId, eventId);
    if (!success) {
      return res.status(404).json({ message: 'User was not registered for this event.' });
    }

    return res.status(200).json({ message: 'Registration cancelled.' });
  } catch (err) {
    console.error('Cancellation error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// 👉 List Upcoming Events (Sorted)
const handleUpcomingEvents = async (req, res) => {
  try {
    const events = await getUpcomingEvents();
    const sorted = sortEvents(events);
    return res.json(sorted);
  } catch (err) {
    console.error('Error fetching upcoming events:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// 👉 Event Stats
const handleEventStats = async (req, res) => {
  try {
    const eventId = req.params.id;
    const event = await getEventById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found.' });

    const count = await getRegistrationCount(eventId);
    const remaining = event.capacity - count;
    const percentageUsed = ((count / event.capacity) * 100).toFixed(2);

    return res.json({
      totalRegistrations: count,
      remainingCapacity: remaining,
      percentageUsed: `${percentageUsed}%`,
    });
  } catch (err) {
    console.error('Error fetching stats:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

const handleGetRegisteredUsers = async (req, res) => {
  const eventId = req.params.id;
  try {
    const result = await db.query(
      `SELECT u.id, u.name, u.email
       FROM registrations r
       JOIN users u ON r.user_id = u.id
       WHERE r.event_id = $1 AND r.status = 'registered'`,
      [eventId]
    );
    return res.json(result.rows);
  } catch (err) {
    console.error('Error getting registered users:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

const handleGetCancelledUsers = async (req, res) => {
  const eventId = req.params.id;
  try {
    const result = await db.query(
      `SELECT u.id, u.name, u.email
       FROM registrations r
       JOIN users u ON r.user_id = u.id
       WHERE r.event_id = $1 AND r.status = 'cancelled'`,
      [eventId]
    );
    return res.json(result.rows);
  } catch (err) {
    console.error('Error getting cancelled users:', err);
    res.status(500).json({ message: 'Server error' });
  }
};


const handleGetEventStats = async (req, res) => {
  const eventId = req.params.id;

  try {
    const stats = await getEventStats(eventId);
    res.json(stats);
  } catch (error) {
    console.error('Stats error:', error.message);
    res.status(404).json({ message: 'Event not found or stats error' });
  }
};

module.exports = {
  handleCreateEvent,
  handleGetEventDetails,
  handleRegister,
  handleCancel,
  handleUpcomingEvents,
  handleEventStats,
  handleGetEventStats,
  handleGetRegisteredUsers,   // 👈 Export these
  handleGetCancelledUsers     // 👈
};


