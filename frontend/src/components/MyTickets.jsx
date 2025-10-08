import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const MyTickets = ({ user }) => {
  const [tickets, setTickets] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const res = await axios.get('http://localhost:5555/api/tickets', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setTickets(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">My Tickets</h2>
      <table className="w-full bg-white shadow-md">
        <thead>
          <tr>
            <th className="p-2">ID</th>
            <th className="p-2">Status</th>
            <th className="p-2">Assigned To</th>
            <th className="p-2">Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map(ticket => (
            <tr key={ticket._id} onClick={() => navigate(`/ticket/${ticket._id}`)} className="border-t cursor-pointer hover:bg-gray-100">
              <td className="p-2">{ticket._id}</td>
              <td className="p-2">{ticket.status}</td>
              <td className="p-2">{ticket.assignedTo ? ticket.assignedTo.name : 'Unassigned'}</td>
              <td className="p-2">{new Date(ticket.updatedAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyTickets;
