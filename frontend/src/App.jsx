import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import CreateTicket from './components/CreateTicket';
import MyTickets from './components/MyTickets';
import TicketDetail from './components/TicketDetail';
import Dashboard from './components/Dashboard';

function App() {
  const [user, setUser] = useState(null);
  const [isLogin, setIsLogin] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // For simplicity, assume user is set, but in real app, decode token
      // Here, we'll set a dummy, but better to have a context or fetch user
      // For demo, after login, it's set.
    }
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  if (!user) {
    return isLogin ? <Login setUser={setUser} setIsLogin={setIsLogin} /> : <Register setUser={setUser} setIsLogin={setIsLogin} />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-blue-600 text-white p-4">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-xl">Helpdesk</h1>
            <div>
              {user.role === 'employee' ? (
                <>
                  <Link to="/create" className="mr-4">Create Ticket</Link>
                  <Link to="/tickets" className="mr-4">My Tickets</Link>
                </>
              ) : (
                <Link to="/dashboard" className="mr-4">Dashboard</Link>
              )}
              <button onClick={logout} className="bg-red-500 px-4 py-2">Logout</button>
            </div>
          </div>
        </nav>
        <Routes>
          {user.role === 'employee' ? (
            <>
              <Route path="/" element={<Navigate to="/create" />} />
              <Route path="/create" element={<CreateTicket user={user} />} />
              <Route path="/tickets" element={<MyTickets user={user} />} />
              <Route path="/ticket/:id" element={<TicketDetail user={user} />} />
            </>
          ) : (
            <>
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={<Dashboard user={user} />} />
              <Route path="/ticket/:id" element={<TicketDetail user={user} />} />
            </>
          )}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
