import { useNavigate } from 'react-router-dom';

export function PersonalPage() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="personal-header">
        <div style={{ fontSize: '13px', color: '#aaa', marginBottom: '6px' }}>Área personal</div>
        <div className="greet">¡Hola, Judith! 👋</div>
      </div>

      <div className="timeline-card">
        <div className="timeline-title">Línea de tiempo</div>
        <div className="timeline-filters">
          <div className="filter-pill">Próximos 7 días <span className="arrow">▾</span></div>
          <div className="filter-pill">Ordenar por fecha <span className="arrow">▾</span></div>
          <input
            type="text"
            placeholder="Buscar por tipo o nombre de actividad"
            style={{ flex: 1, border: '0.5px solid #ddd', borderRadius: '20px', padding: '5px 14px', fontSize: '12px', fontFamily: 'var(--font)', background: '#fafafa', color: '#333' }}
          />
        </div>
        <div className="empty-timeline">
          <div className="icon">📋</div>
          No hay actividades que requieran acciones
        </div>
      </div>

      <div className="timeline-card">
        <div className="timeline-title">Cursos a los que se ha accedido recientemente</div>
        <div className="courses-grid">
          <div className="course-card" onClick={() => navigate('/activities')}>
            <div className="course-thumb c1">⚙️</div>
            <div className="course-info">
              <div className="course-name">Algorítmica y programación II</div>
              <div className="course-sub">Sede Comodoro Rivadavia</div>
            </div>
          </div>
          <div className="course-card">
            <div className="course-thumb c2">💬</div>
            <div className="course-info">
              <div className="course-name">Estrategias comunicacionales</div>
              <div className="course-sub">Sede Comodoro Rivadavia</div>
            </div>
          </div>
          <div className="course-card">
            <div className="course-thumb c3">🗄️</div>
            <div className="course-info">
              <div className="course-name">Bases de datos I</div>
              <div className="course-sub">Sede Comodoro Rivadavia</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
