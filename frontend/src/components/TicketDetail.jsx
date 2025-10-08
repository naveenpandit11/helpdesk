import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const TicketDetail = ({ user }) => {
  const { id } = useParams();
  const ticketId = id;
  const [ticket, setTicket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    fetchTicket();
    fetchMessages();
  }, [ticketId]);

  const fetchTicket = async () => {
    try {
      const res = await axios.get(`http://localhost:5555/api/tickets/${ticketId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setTicket(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchMessages = async () => {
    try {
      const res = await axios.get(`http://localhost:5555/api/tickets/${ticketId}/chat`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setMessages(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const sendMessage = async () => {
    try {
      await axios.post(`http://localhost:5555/api/tickets/${ticketId}/chat`, {
        message: newMessage,
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setNewMessage('');
      fetchMessages();
    } catch (error) {
      console.error(error);
    }
  };

  const closeTicket = async () => {
    try {
      await axios.put(`http://localhost:5555/api/tickets/${ticketId}`, {
        status: 'Resolved',
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      fetchTicket();
    } catch (error) {
      console.error(error);
    }
  };

  if (!ticket) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">{ticket.title}</h2>
      <p>{ticket.description}</p>
      <p>Status: {ticket.status}</p>
      <button onClick={closeTicket} className="bg-green-500 text-white p-2 mt-4">Close Ticket</button>
      <div className="mt-6">
        <h3 className="text-xl mb-2">Chat</h3>
        <div className="border p-4 h-64 overflow-y-scroll">
          {messages.map(msg => (
            <div key={msg._id} className="mb-2">
              <strong>{msg.senderId.name} ({msg.senderId.role}):</strong> {msg.message}
            </div>
          ))}
        </div>
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="w-full p-2 border mt-2"
          placeholder="Type message"
        />
        <button onClick={sendMessage} className="bg-blue-500 text-white p-2 mt-2">Send</button>
      </div>
    </div>
  );
};

export default TicketDetail;
