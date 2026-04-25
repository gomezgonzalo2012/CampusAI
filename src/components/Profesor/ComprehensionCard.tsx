// src/components/Profesor/ComprehensionCard.tsx

import type { GlobalMetrics } from '../../data/dashboardData';

interface ComprehensionCardProps {
  metrics: GlobalMetrics;
}

export function ComprehensionCard({ metrics }: ComprehensionCardProps) {
  const levelColors = {
    alto: 'var(--uni-teal)',
    medio: 'var(--uni-gold)',
    bajo: '#E24B4A',
  };

  const levelLabels = {
    alto: 'Alto',
    medio: 'Medio',
    bajo: 'Bajo',
  };

  return (
    <div className="comprehension-card">
      <div className="comprehension-header">
        <h2>Nivel de comprensión general</h2>
        <span
          className="level-badge"
          style={{ backgroundColor: levelColors[metrics.comprehensionLevel] }}
        >
          {levelLabels[metrics.comprehensionLevel]}
        </span>
      </div>
      <div className="progress-bars">
        <div className="progress-bar-row">
          <span className="progress-label">Alto</span>
          <div className="progress-bar-bg">
            <div
              className="progress-bar-fill verde"
              style={{ width: `${metrics.porcentajeAlto}%` }}
            />
          </div>
          <span className="progress-value">{metrics.porcentajeAlto}%</span>
        </div>
        <div className="progress-bar-row">
          <span className="progress-label">Medio</span>
          <div className="progress-bar-bg">
            <div
              className="progress-bar-fill amarillo"
              style={{ width: `${metrics.porcentajeMedio}%` }}
            />
          </div>
          <span className="progress-value">{metrics.porcentajeMedio}%</span>
        </div>
        <div className="progress-bar-row">
          <span className="progress-label">Bajo</span>
          <div className="progress-bar-bg">
            <div
              className="progress-bar-fill rojo"
              style={{ width: `${metrics.porcentajeBajo}%` }}
            />
          </div>
          <span className="progress-value">{metrics.porcentajeBajo}%</span>
        </div>
      </div>
      <p className="ultimo-analisis">Último análisis: {metrics.ultimoAnalisis}</p>
    </div>
  );
}
