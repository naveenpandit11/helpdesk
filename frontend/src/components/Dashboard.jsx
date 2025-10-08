import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = ({ user }) => {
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

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5555/api/tickets/${id}`, { status }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      fetchTickets();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">IT Dashboard</h2>
      <table className="w-full bg-white shadow-md">
        <thead>
          <tr>
            <th className="p-2">ID</th>
            <th className="p-2">Employee</th>
            <th className="p-2">Category</th>
            <th className="p-2">Priority</th>
            <th className="p-2">Status</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map(ticket => (
            <tr key={ticket._id} onClick={() => navigate(`/ticket/${ticket._id}`)} className="border-t cursor-pointer hover:bg-gray-100">
              <td className="p-2">{ticket._id}</td>
              <td className="p-2">{ticket.createdBy.name}</td>
              <td className="p-2">{ticket.category}</td>
              <td className="p-2">{ticket.priority}</td>
              <td className="p-2">{ticket.status}</td>
              <td className="p-2" onClick={(e) => e.stopPropagation()}>
                <button onClick={() => updateStatus(ticket._id, 'In Progress')} className="bg-yellow-500 text-white p-1 mr-2">In Progress</button>
                <button onClick={() => updateStatus(ticket._id, 'Resolved')} className="bg-green-500 text-white p-1">Resolve</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
