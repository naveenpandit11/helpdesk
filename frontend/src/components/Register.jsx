import { useState } from 'react';
import axios from 'axios';

const Register = ({ setUser, setIsLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('employee');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5555/api/auth/register', { name, email, password, role });
      localStorage.setItem('token', res.data.token);
      setUser(res.data);
    } catch (error) {
      alert('Registration failed: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md">
        <h2 className="text-2xl mb-4">Register</h2>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 mb-4 border"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-4 border"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-4 border"
          required
        />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full p-2 mb-4 border"
        >
          <option value="employee">Employee</option>
          <option value="it_support">IT Support</option>
        </select>
        <button type="submit" className="w-full bg-green-500 text-white p-2 mb-4">Register</button>
        <button type="button" onClick={() => setIsLogin(true)} className="w-full bg-blue-500 text-white p-2">Already have an account? Login</button>
      </form>
    </div>
  );
};

export default Register;
