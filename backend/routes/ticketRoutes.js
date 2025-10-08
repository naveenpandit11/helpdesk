const express = require('express');
const { createTicket, getTickets, getTicketById, updateTicket, classifyTicket, routeTicket } = require('../controllers/ticketController');
const { sendMessage, getMessages } = require('../controllers/chatController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').post(authMiddleware, createTicket).get(authMiddleware, getTickets);
router.route('/:id').get(authMiddleware, getTicketById).put(authMiddleware, updateTicket);
router.route('/:id/chat').post(authMiddleware, sendMessage).get(authMiddleware, getMessages);

// Endpoints for AI integration
router.route('/classify').post(authMiddleware, classifyTicket);
router.route('/route').post(authMiddleware, routeTicket);

module.exports = router;
