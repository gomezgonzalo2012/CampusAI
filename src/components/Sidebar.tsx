import { useNavigate, useLocation } from 'react-router-dom';
import type { Role } from './TopNav';

interface SidebarProps {
  role: Role;
}

const alumnoItems = [
  { label: 'Página principal', icon: '🏠', route: '/' },
  { label: 'Material de estudio', icon: '📚', route: '/alumno/materiales' },
  { label: 'Chat RAG', icon: '🤖', route: '/alumno/chat-rag' },
  { label: 'Mi progreso', icon: '📊', route: '/alumno/progreso' },
];

const profesorItems = [
  { label: 'Dashboard', icon: '📈', route: '/profesor/dashboard' },
  { label: 'Subir material', icon: '📤', route: '/profesor/subir' },
  { label: 'Gestionar materiales', icon: '📋', route: '/profesor/materiales' },
];

export function Sidebar({ role }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const items = role === 'alumno' ? alumnoItems : profesorItems;

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <div className="sidebar-section-title">Navegación</div>
        {items.map((item) => (
          <div
            key={item.route}
            className={`sidebar-item ${location.pathname === item.route ? 'active' : ''}`}
            onClick={() => navigate(item.route)}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
