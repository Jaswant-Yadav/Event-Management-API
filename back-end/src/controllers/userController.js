const { createUser, getUserById, getUserByEmail , getUsersForEvent} = require('../models/userModel');

// 👉 Create a new user
const handleCreateUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required.' });
    }

    const existing = await getUserByEmail(email);
    if (existing) {
      return res.status(409).json({ message: 'Email already registered.' });
    }

    const user = await createUser(name, email);
    return res.status(201).json(user);
  } catch (err) {
    console.error('Error creating user:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// 👉 Get a user by ID
const handleGetUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await getUserById(id);

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.json(user);
  } catch (err) {
    console.error('Error fetching user:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

const getEventUsers = async (req, res) => {
   try {
    const eventId = req.params.id;
    const users = await getUsersForEvent(eventId);
    res.json(users);
  } catch (err) {
    console.error('Error fetching users for event:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {
  handleCreateUser,
  handleGetUser,
  getEventUsers
};
