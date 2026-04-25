import { usePetContext } from '../../context/PetContext';
import { usePet } from '../../hooks/usePet';

interface Achievement {
  icon: string;
  name: string;
  xp: number;
}

const achievements: Achievement[] = [
  { icon: '❓', name: 'Pregunta a la IA', xp: 10 },
  { icon: '✋', name: 'Consulta al prof.', xp: 20 },
  { icon: '📤', name: 'Entregá una tarea', xp: 50 },
  { icon: '⭐', name: 'Buena calificación', xp: 100 },
  { icon: '⏰', name: 'Entrega a tiempo', xp: 25 },
  { icon: '📝', name: 'Aprobá un examen', xp: 150 },
  { icon: '✅', name: 'Todas las tareas', xp: 120 },
  { icon: '📈', name: 'Mejorar nota ant.', xp: 80 },
];

interface PetViewProps {
  onShowPetSelect: () => void;
}

export function PetView({ onShowPetSelect }: PetViewProps) {
  const { pet } = usePetContext();
  const { getMood } = usePet();

  const xpPercent = Math.min((pet.xp / pet.xpToNext) * 100, 100);

  return (
    <div className="chat-view active">
      <div className="pet-panel">
        <div className="pet-stage">
          <div className="pet-level-badge">LVL {pet.level}</div>
          <div className="pet-emoji">{pet.emoji}</div>
          <div className="pet-mood">{getMood()}</div>
        </div>

        <div className="stat-bars">
          <div className="stat-row">
            <div className="stat-label">XP total</div>
            <div className="stat-bar-bg">
              <div className="stat-bar-fill xp" style={{ width: `${xpPercent}%` }}></div>
            </div>
            <div className="stat-val">{pet.xp}</div>
          </div>
          <div className="stat-row">
            <div className="stat-label">Vitalidad</div>
            <div className="stat-bar-bg">
              <div className="stat-bar-fill hp" style={{ width: '75%' }}></div>
            </div>
            <div className="stat-val">75%</div>
          </div>
          <div className="stat-row">
            <div className="stat-label">Ánimo</div>
            <div className="stat-bar-bg">
              <div className="stat-bar-fill mood" style={{ width: '60%' }}></div>
            </div>
            <div className="stat-val">60%</div>
          </div>
        </div>

        <div style={{ width: '100%', borderTop: '0.5px solid #e0e0e0', paddingTop: '10px', marginTop: '4px' }}>
          <div style={{ fontSize: '11px', fontWeight: '700', color: '#888', marginBottom: '8px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
            Logros disponibles
          </div>
          <div className="logros-grid">
            {achievements.map((a) => (
              <div key={a.name} className="logro-card">
                <div className="logro-icon">{a.icon}</div>
                <div className="logro-info">
                  <div className="logro-name">{a.name}</div>
                  <div className="logro-xp">+{a.xp} XP</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          className="choose-btn"
          style={{ marginTop: '10px', background: 'rgba(0,0,0,0.06)', color: '#888', fontSize: '11px' }}
          onClick={onShowPetSelect}
        >
          Cambiar compañero
        </button>
      </div>
    </div>
  );
}
