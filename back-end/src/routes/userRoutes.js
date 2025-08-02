const express = require('express');
const router = express.Router();
const {
  handleCreateUser,
  handleGetUser,
  getEventUsers,
} = require('../controllers/userController');

const { validateUserInput } = require('../middleware/validateInput');


router.post('/',validateUserInput, handleCreateUser);    
router.get('/:id', handleGetUser);     
router.get('/:id/users', getEventUsers);

module.exports = router;
