import { useState } from 'react';
import axios from 'axios';

const CreateTicket = ({ user }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Network');
  const [priority, setPriority] = useState('Low');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5555/api/tickets', {
        title,
        description,
        category,
        priority,
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      alert('Ticket created');
      setTitle('');
      setDescription('');
    } catch (error) {
      alert('Failed to create ticket');
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">Create New Ticket</h2>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 mb-4 border"
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-2 mb-4 border"
          required
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full p-2 mb-4 border">
          <option>Network</option>
          <option>Software</option>
          <option>Hardware</option>
          <option>Other</option>
        </select>
        <select value={priority} onChange={(e) => setPriority(e.target.value)} className="w-full p-2 mb-4 border">
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <button type="submit" className="w-full bg-blue-500 text-white p-2">Submit Ticket</button>
      </form>
    </div>
  );
};

export default CreateTicket;
