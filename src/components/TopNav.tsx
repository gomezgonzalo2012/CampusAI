import { Link, useLocation, useNavigate } from 'react-router-dom';

export type Role = 'alumno' | 'profesor';

interface TopNavProps {
  role: Role;
  onRoleChange: (role: Role) => void;
}

export function TopNav({ role, onRoleChange }: TopNavProps) {
  const location = useLocation();
  const navigate = useNavigate();

  function handleRoleChange(newRole: Role) {
    onRoleChange(newRole);
    if (newRole === 'profesor') {
      navigate('/profesor/dashboard');
    }
  }

  return (
    <nav className="top-nav">
      <div className="nav-logo">UNPSJB</div>
      <div className="nav-links">
        <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
          Página principal
        </Link>
        <Link to="/personal" className={`nav-link ${location.pathname === '/personal' ? 'active' : ''}`}>
          Área personal
        </Link>
        <Link to="/activities" className={`nav-link ${location.pathname === '/activities' ? 'active' : ''}`}>
          Mis cursos
        </Link>
      </div>
      <div className="role-toggle">
        <button
          className={`role-btn ${role === 'alumno' ? 'active' : ''}`}
          onClick={() => handleRoleChange('alumno')}
        >
          Alumno
        </button>
        <button
          className={`role-btn ${role === 'profesor' ? 'active' : ''}`}
          onClick={() => handleRoleChange('profesor')}
        >
          Profesor
        </button>
      </div>
      <div className="nav-right">
        <div className="nav-bell">
          🔔
          <div className="nav-badge">1</div>
        </div>
        <div className="nav-avatar">JD</div>
      </div>
    </nav>
  );
}
