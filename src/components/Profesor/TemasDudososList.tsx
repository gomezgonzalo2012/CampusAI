// src/components/Profesor/TemasDudososList.tsx

interface TemaDudoso {
  tema: string;
  cantidad: number;
}

interface TemasDudososListProps {
  temas: TemaDudoso[];
}

export function TemasDudososList({ temas }: TemasDudososListProps) {
  const maxCantidad = Math.max(...temas.map((t) => t.cantidad));

  return (
    <div className="temas-dudosos-card">
      <h2>Temas con más dudas</h2>
      <ul className="temas-list">
        {temas.map((item, index) => (
          <li key={index} className="tema-item">
            <div className="tema-info">
              <span className="tema-name">{item.tema}</span>
              <span className="tema-cantidad">{item.cantidad} dudas</span>
            </div>
            <div className="tema-bar-bg">
              <div
                className="tema-bar-fill"
                style={{ width: `${(item.cantidad / maxCantidad) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
