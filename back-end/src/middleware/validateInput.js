const validateEventInput = (req, res, next) => {
  const { title, datetime, location, capacity } = req.body;

  if (!title || !datetime || !location || capacity == null) {
    return res.status(400).json({ message: 'Missing required fields.' });
  }

  if (typeof capacity !== 'number' || capacity <= 0 || capacity > 1000) {
    return res.status(400).json({ message: 'Invalid capacity.' });
  }

  next();
};

const validateUserInput = (req, res, next) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required.' });
  }

  // You could add email format validation here
  next();
};

module.exports = {
  validateEventInput,
  validateUserInput,
};
