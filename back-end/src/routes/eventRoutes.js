const express = require('express');
const router = express.Router();
const {
  handleCreateEvent,
  handleGetEventDetails,
  handleRegister,
  handleCancel,
  handleUpcomingEvents,
  handleEventStats,
  handleGetRegisteredUsers,
  handleGetCancelledUsers,
  handleGetEventStats
} = require('../controllers/eventController');

const { validateEventInput } = require('../middleware/validateInput');

router.post('/',validateEventInput, handleCreateEvent);                  // POST /events
router.get('/upcoming', handleUpcomingEvents);        // GET /events/upcoming
router.get('/:id', handleGetEventDetails);            // GET /events/:id
router.post('/:id/register', handleRegister);         // POST /events/:id/register
router.delete('/:id/cancel/:userId', handleCancel);   // DELETE /events/:id/cancel/:userId
router.get('/:id/stats', handleEventStats);           // GET /events/:id/stats

router.get('/:id/registrations', handleGetRegisteredUsers);   // Registered users
router.get('/:id/cancellations', handleGetCancelledUsers);    // Cancelled users

router.get('/:id/stats', handleGetEventStats);

module.exports = router;
