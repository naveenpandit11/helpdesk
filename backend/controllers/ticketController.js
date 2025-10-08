const Ticket = require('../models/Ticket');
const User = require('../models/User');
const { classifyCategory, classifyPriority } = require('../services/classifier');

const createTicket = async (req, res) => {
  const { title, description } = req.body;
  try {
    // Classify category and priority using NLP
    const text = `${title} ${description}`;
    const category = classifyCategory(text);
    const priority = classifyPriority(text);

    // Auto-assign to an IT support user
    const itSupport = await User.findOne({ role: 'it_support' });
    const assignedTo = itSupport ? itSupport._id : null;

    const ticket = await Ticket.create({
      title,
      description,
      category,
      priority,
      createdBy: req.user._id,
      assignedTo,
    });
    res.status(201).json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTickets = async (req, res) => {
  try {
    let tickets;
    if (req.user.role === 'it_support') {
      tickets = await Ticket.find().populate('createdBy', 'name email').populate('assignedTo', 'name email');
    } else {
      tickets = await Ticket.find({ createdBy: req.user._id }).populate('assignedTo', 'name email');
    }
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id).populate('createdBy', 'name email').populate('assignedTo', 'name email');
    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }
    // Check if user can access
    if (req.user.role !== 'it_support' && ticket.createdBy._id.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }
    res.json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }
    if (req.user.role !== 'it_support') {
      return res.status(401).json({ message: 'Not authorized' });
    }
    const updatedTicket = await Ticket.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedTicket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const classifyTicket = async (req, res) => {
  const { text } = req.body;
  try {
    const category = classifyCategory(text);
    const priority = classifyPriority(text);
    res.json({ category, priority });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const routeTicket = async (req, res) => {
  const { category } = req.body;
  try {
    const itSupport = await User.findOne({ role: 'it_support' });
    const assignedTo = itSupport ? itSupport._id : null;
    res.json({ assignedTo });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createTicket, getTickets, getTicketById, updateTicket, classifyTicket, routeTicket };
