const db = require('./db');

// Create a new user
const createUser = async (name, email) => {
  const result = await db.query(
    `INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *`,
    [name, email]
  );
  return result.rows[0];
};

// Get user by ID
const getUserById = async (id) => {
  const result = await db.query(
    `SELECT * FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0];
};

// Get user by email
const getUserByEmail = async (email) => {
  const result = await db.query(
    `SELECT * FROM users WHERE email = $1`,
    [email]
  );
  return result.rows[0];
};

// Register user for an event
const registerUserForEvent = async (userId, eventId) => {
  await db.query(
    `INSERT INTO event_registrations (user_id, event_id) VALUES ($1, $2)`,
    [userId, eventId]
  );
};

// Check if user is already registered
const isUserRegistered = async (userId, eventId) => {
  const result = await db.query(
    `SELECT * FROM event_registrations WHERE user_id = $1 AND event_id = $2`,
    [userId, eventId]
  );
  return result.rowCount > 0;
};

// Cancel a user's registration
const cancelRegistration = async (userId, eventId) => {
  const result = await db.query(
    `DELETE FROM event_registrations WHERE user_id = $1 AND event_id = $2`,
    [userId, eventId]
  );
  return result.rowCount > 0;
};

// Count how many users registered for an event
const getRegistrationCount = async (eventId) => {
  const result = await db.query(
    `SELECT COUNT(*) FROM event_registrations WHERE event_id = $1`,
    [eventId]
  );
  return parseInt(result.rows[0].count, 10);
};

// 🔥 NEW: Get all users registered for an event
const getUsersForEvent = async (eventId) => {
  const result = await db.query(
    `SELECT users.id, users.name, users.email
     FROM event_registrations
     JOIN users ON users.id = event_registrations.user_id
     WHERE event_registrations.event_id = $1`,
    [eventId]
  );
  return result.rows;
};

module.exports = {
  createUser,
  getUserById,
  getUserByEmail,
  registerUserForEvent,
  isUserRegistered,
  cancelRegistration,
  getRegistrationCount,
  getUsersForEvent, // ✅ don't forget to export it!
};
