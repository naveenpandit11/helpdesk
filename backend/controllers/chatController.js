const Chat = require('../models/Chat');
const Ticket = require('../models/Ticket');

const sendMessage = async (req, res) => {
  const { message } = req.body;
  const { id } = req.params; // ticket id
  try {
    const ticket = await Ticket.findById(id);
    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }
    // Check access
    if (req.user.role !== 'it_support' && ticket.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }
    const chat = await Chat.create({
      ticketId: id,
      senderId: req.user._id,
      message,
    });
    res.status(201).json(chat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMessages = async (req, res) => {
  const { id } = req.params;
  try {
    const ticket = await Ticket.findById(id);
    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }
    if (req.user.role !== 'it_support' && ticket.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }
    const messages = await Chat.find({ ticketId: id }).populate('senderId', 'name role').sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { sendMessage, getMessages };
