// src/components/Profesor/DashboardHeader.tsx

interface DashboardHeaderProps {
  periodo: 'semana' | 'mes';
  onPeriodoChange: (p: 'semana' | 'mes') => void;
}

export function DashboardHeader({ periodo, onPeriodoChange }: DashboardHeaderProps) {
  return (
    <div className="dashboard-header">
      <h1>Dashboard de la clase</h1>
      <div className="period-filters">
        <button
          className={`filter-pill ${periodo === 'semana' ? 'active' : ''}`}
          onClick={() => onPeriodoChange('semana')}
        >
          Última semana
        </button>
        <button
          className={`filter-pill ${periodo === 'mes' ? 'active' : ''}`}
          onClick={() => onPeriodoChange('mes')}
        >
          Último mes
        </button>
      </div>
    </div>
  );
}
