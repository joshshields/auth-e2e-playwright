import { useNavigate } from 'react-router-dom';
import { logout } from '../auth/auth';

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div>
      <h1 data-testid="dashboard-title">Dashboard</h1>
      <button data-testid="logout" onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;

