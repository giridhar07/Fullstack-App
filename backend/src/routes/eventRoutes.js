const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const {
  getEvents,
  getEventById,
  createEvent,
  editEvent,
  deleteEvent,
} = require('../controllers/eventController');


router.use(auth);
router.get('/', getEvents);
router.get('/:id', getEventById);
router.post('/', createEvent);
router.put('/edit', editEvent);
router.delete('/:id', deleteEvent);

module.exports = router;
