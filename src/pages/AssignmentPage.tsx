import { useNavigate } from 'react-router-dom';
import { usePetContext } from '../context/PetContext';

export function AssignmentPage() {
  const navigate = useNavigate();
  const { awardXP } = usePetContext();

  const handleEntrega = () => {
    awardXP(50, '¡Entregaste una tarea!');
  };

  return (
    <div>
      <div className="breadcrumb">
        <span style={{ cursor: 'pointer' }} onClick={() => navigate('/activities')}>AyPII</span> /
        <span style={{ cursor: 'pointer', color: 'var(--uni-teal)' }}>ESPACIO de PRÁCTICA</span> /
        <span style={{ color: '#888' }}>Entrega Ejercicio TP1 por grupo</span>
      </div>

      <div className="assignment-card">
        <div className="assignment-title">
          <div className="assignment-icon">📤</div>
          <h1>Entrega Ejercicio TP1 por grupo</h1>
        </div>

        <div className="assignment-meta">
          <div className="meta-row"><strong>Apertura:</strong> sábado, 11 de abril de 2026, 00:00</div>
          <div className="meta-row"><strong>Cierre:</strong> miércoles, 15 de abril de 2026, 23:59</div>
        </div>

        <div className="assignment-body">
          <p>Estimados/as</p>
          <p>A través de esta tarea les solicitamos la entrega del ejercicio 4 del tp1. Etiquetando el mismo <strong>Comision_grupo_Nro_tp1_ejer4</strong></p>
          <p>Tendrán tiempo hasta el miércoles 15 de abril de 2026 23:59</p>
          <p>Un cordial saludo</p>
        </div>

        <button className="btn-primary" onClick={handleEntrega}>Agregar entrega</button>
      </div>

      <div className="assignment-card">
        <div style={{ fontSize: '17px', fontWeight: '800', color: '#333', marginBottom: '14px' }}>
          Estado de la entrega
        </div>
        <table className="delivery-table">
          <tr>
            <td>Estado de la entrega</td>
            <td style={{ fontSize: '13px', color: '#888' }}>Todavía no se han realizado envíos</td>
          </tr>
          <tr>
            <td>Estado de la calificación</td>
            <td style={{ fontSize: '13px', color: '#888' }}>Sin calificar</td>
          </tr>
          <tr>
            <td>Tiempo restante</td>
            <td className="overdue-text">La Tarea está retrasada por: 9 días 13 horas</td>
          </tr>
          <tr>
            <td>Última modificación</td>
            <td style={{ fontSize: '13px', color: '#888' }}>-</td>
          </tr>
          <tr>
            <td>Comentarios de la entrega</td>
            <td><span className="comment-link">› Comentarios (0)</span></td>
          </tr>
        </table>
      </div>
    </div>
  );
}
