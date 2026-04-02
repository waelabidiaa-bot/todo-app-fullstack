
import '../assets/pages.css'


import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Home() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Retrieve user info from localStorage (set during login/register)
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      // If no user, redirect to login
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="home-container">
  <h1>Welcome, {user.username}!</h1>
  <p>Email: {user.email}</p>
  <p>This is your personal dashboard.</p>
  <div className="action-buttons">
    <Link to="/todos"><button className="primary">Go to My Todos</button></Link>
    <button onClick={handleLogout} className="danger">Logout</button>
  </div>
</div>
  );
}

export default Home;