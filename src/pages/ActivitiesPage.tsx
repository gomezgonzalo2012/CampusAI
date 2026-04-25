import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Task {
  name: string;
  date: string;
  status: 'pending' | 'overdue';
  grade: string;
  sublabel: string;
}

interface ActivitySection {
  icon: string;
  name: string;
  expanded: boolean;
  tasks?: Task[];
}

export function ActivitiesPage() {
  const navigate = useNavigate();
  const [sections, setSections] = useState<ActivitySection[]>([
    { icon: '💬', name: 'Foros', expanded: false },
    { icon: '📖', name: 'Glosarios', expanded: false },
    { icon: '📄', name: 'Recursos', expanded: false },
    {
      icon: '📤',
      name: 'Tareas',
      expanded: true,
      tasks: [
        {
          name: 'Entrega Ejercicio TP1 por grupo',
          date: 'miércoles, 15 abril, 23:59',
          status: 'overdue',
          grade: '-',
          sublabel: 'ESPACIO de PRÁCTICA',
        },
        {
          name: 'Entrega Ejercicio Tp2 por grupo',
          date: 'miércoles, 22 abril, 23:59',
          status: 'pending',
          grade: '-',
          sublabel: 'ESPACIO de PRÁCTICA',
        },
      ],
    },
  ]);

  const toggleSection = (index: number) => {
    setSections(prev =>
      prev.map((s, i) =>
        i === index ? { ...s, expanded: !s.expanded } : s
      )
    );
  };

  return (
    <div>
      <div className="activities-header">
        <div style={{ fontSize: '18px', fontWeight: '800', color: '#333', marginBottom: '2px' }}>
          Algorítmica y programación II
        </div>
        <div className="activity-tabs">
          <div className="activity-tab">Curso</div>
          <div className="activity-tab">Participantes</div>
          <div className="activity-tab">Calificaciones</div>
          <div className="activity-tab active">Actividades</div>
        </div>
        <div className="activities-header">
          <h1>Actividades</h1>
          <p>Un resumen de todas las actividades de este curso, incluyendo fechas y otra información.</p>
        </div>
      </div>

      {sections.map((section, index) => (
        <div className="activity-section" key={section.name}>
          <div className="activity-section-header" onClick={() => toggleSection(index)}>
            <span>{section.expanded ? '▼' : '▶'}</span>
            <span className="activity-section-icon">{section.icon}</span>
            <span className="activity-section-name">{section.name}</span>
            <span className="chevron">›</span>
          </div>
          {section.expanded && section.tasks && (
            <table className="tasks-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Fecha de entrega</th>
                  <th>Estado de la entrega</th>
                  <th>Calificación</th>
                </tr>
              </thead>
              <tbody>
                {section.tasks.map((task) => (
                  <tr key={task.name}>
                    <td>
                      <div
                        className="task-link"
                        onClick={() => task.name.includes('TP1') && navigate('/assignment/1')}
                      >
                        {task.name}
                      </div>
                      <div className="task-sublabel">{task.sublabel}</div>
                    </td>
                    <td style={{ fontSize: '13px', color: '#888' }}>{task.date}</td>
                    <td>
                      <span className={`status-badge ${task.status}`}>
                        ✗ {task.status === 'pending' ? 'No entregado' : 'Vencida'}
                      </span>
                    </td>
                    <td style={{ fontSize: '13px', color: '#aaa' }}>{task.grade}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ))}
    </div>
  );
}
