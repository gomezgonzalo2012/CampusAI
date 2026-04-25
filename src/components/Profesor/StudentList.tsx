// src/components/Profesor/StudentList.tsx

import type { Student } from '../../data/dashboardData';

interface StudentListProps {
  students: Student[];
  onStudentClick: (student: Student) => void;
}

const statusColors = {
  verde: '#1D9E75',
  amarillo: '#EF9F27',
  rojo: '#E24B4A',
};

const statusLabels = {
  verde: 'Verde',
  amarillo: 'Amarillo',
  rojo: 'Rojo',
};

export function StudentList({ students, onStudentClick }: StudentListProps) {
  // Sort: necesitaApoyo first, then by status (rojo > amarillo > verde)
  const sortedStudents = [...students].sort((a, b) => {
    if (a.necesitaApoyo && !b.necesitaApoyo) return -1;
    if (!a.necesitaApoyo && b.necesitaApoyo) return 1;
    const statusOrder = { rojo: 0, amarillo: 1, verde: 2 };
    return statusOrder[a.status] - statusOrder[b.status];
  });

  return (
    <div className="student-list-container">
      <h2>Alumnos</h2>
      <div className="student-list">
        {sortedStudents.map((student) => (
          <div
            key={student.id}
            className={`student-card ${student.necesitaApoyo ? 'needs-help' : ''}`}
            onClick={() => onStudentClick(student)}
          >
            <div className="student-avatar" style={{ backgroundColor: statusColors[student.status] }}>
              {student.avatar}
            </div>
            <div className="student-info">
              <span className="student-name">{student.name}</span>
              <span className="student-activity">{student.actividadReciente}</span>
            </div>
            <div className="student-badges">
              <span
                className="status-badge-student"
                style={{ backgroundColor: statusColors[student.status] }}
              >
                {statusLabels[student.status]}
              </span>
              {student.necesitaApoyo && (
                <span className="apoyo-flag" title="Necesita apoyo">⚠️</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
