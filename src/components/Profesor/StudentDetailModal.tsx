// src/components/Profesor/StudentDetailModal.tsx

import type { Student } from '../../data/dashboardData';

interface StudentDetailModalProps {
  student: Student;
  onClose: () => void;
}

const statusColors = {
  verde: '#1D9E75',
  amarillo: '#EF9F27',
  rojo: '#E24B4A',
};

export function StudentDetailModal({ student, onClose }: StudentDetailModalProps) {
  return (
    <div className="student-modal-overlay" onClick={onClose}>
      <div className="student-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="student-modal-header">
          <div
            className="student-modal-avatar"
            style={{ backgroundColor: statusColors[student.status] }}
          >
            {student.avatar}
          </div>
          <div className="student-modal-title">
            <h2>{student.name}</h2>
            <span
              className="status-badge-student"
              style={{ backgroundColor: statusColors[student.status] }}
            >
              {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
            </span>
          </div>
        </div>

        {student.necesitaApoyo && (
          <div className="apoyo-alert">
            ⚠️ Necesita apoyo
          </div>
        )}

        <div className="student-modal-section">
          <h3>Temas dominados</h3>
          {student.temasDominados.length > 0 ? (
            <div className="temas-tags verde-tags">
              {student.temasDominados.map((tema, i) => (
                <span key={i} className="tema-tag verde">{tema}</span>
              ))}
            </div>
          ) : (
            <p className="no-temas">Sin temas dominados aún</p>
          )}
        </div>

        <div className="student-modal-section">
          <h3>Temas con dudas</h3>
          {student.temasConDudas.length > 0 ? (
            <div className="temas-tags amarillo-tags">
              {student.temasConDudas.map((tema, i) => (
                <span key={i} className="tema-tag amarillo">{tema}</span>
              ))}
            </div>
          ) : (
            <p className="no-temas">Sin dudas registradas</p>
          )}
        </div>

        <div className="student-modal-section">
          <h3>Actividad reciente</h3>
          <p className="actividad-text">{student.actividadReciente}</p>
        </div>
      </div>
    </div>
  );
}
