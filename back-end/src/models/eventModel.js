const db = require('./db');

const createEvent = async ({ title, datetime, location, capacity }) => {
  const result = await db.query(
    `INSERT INTO events (title, date_time, location, capacity)
     VALUES ($1, $2, $3, $4) RETURNING id`,
    [title, datetime, location, capacity]
  );
  return result.rows[0];
};

const getEventById = async (id) => {
  const result = await db.query(
    `SELECT * FROM events WHERE id = $1`,
    [id]
  );
  return result.rows[0];
};

const getEventWithRegistrations = async (id) => {
  const event = await getEventById(id);
  const users = await db.query(
    `SELECT users.id, users.name
     FROM event_registrations
     JOIN users ON users.id = event_registrations.user_id
     WHERE event_registrations.event_id = $1`,
    [id]
  );
  return { ...event, registered_users: users.rows };
};

const getUpcomingEvents = async () => {
  const result = await db.query(
    `SELECT * FROM events WHERE date_time > NOW() ORDER BY date_time ASC`
  );
  return result.rows;
};

const getEventStats = async (eventId) => {
  const result = await db.query(`
    SELECT 
      e.capacity,
      COUNT(r.user_id) AS total_registrations
    FROM events e
    LEFT JOIN event_registrations r ON e.id = r.event_id
    WHERE e.id = $1
    GROUP BY e.id;
  `, [eventId]);

  if (result.rows.length === 0) {
    throw new Error('Event not found');
  }

  const { capacity, total_registrations } = result.rows[0];
  const remainingCapacity = capacity - total_registrations;
  const percentageUsed = Math.round((total_registrations / capacity) * 100);

  return {
    totalRegistrations: parseInt(total_registrations),
    remainingCapacity: parseInt(remainingCapacity),
    percentageUsed,
  };
};

module.exports = {
  createEvent,
  getEventById,
  getEventWithRegistrations,
  getUpcomingEvents,
  getEventStats
};
