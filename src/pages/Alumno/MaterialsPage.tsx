import { useState } from 'react';
import { MATERIALES } from '../../data/materials';
import type { Material, MaterialType } from '../../data/materials';

const typeIcons: Record<MaterialType, string> = {
  pdf: '📄',
  texto: '📝',
  link: '🔗',
};

const typeLabels: Record<MaterialType, string> = {
  pdf: 'PDF',
  texto: 'Texto',
  link: 'Link',
};

type FilterType = 'todos' | MaterialType;

export function MaterialsPage() {
  const [filter, setFilter] = useState<FilterType>('todos');
  const [search, setSearch] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);

  const filteredMaterials = MATERIALES.filter((m: Material) => {
    const matchesFilter = filter === 'todos' || m.type === filter;
    const matchesSearch =
      search === '' ||
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.materia.toLowerCase().includes(search.toLowerCase()) ||
      m.descripcion.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="materials-page">
      <div className="materials-header">
        <h1>Material de estudio</h1>
        <p>Accedé a todos los recursos de tus cursos</p>
      </div>

      <div className="materials-controls">
        <div className="filter-pills">
          {(['todos', 'pdf', 'texto', 'link'] as FilterType[]).map((f) => (
            <button
              key={f}
              className={`filter-pill ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'todos' ? 'Todos' : typeIcons[f as MaterialType]} {f === 'todos' ? '' : typeLabels[f as MaterialType]}
            </button>
          ))}
        </div>
        <input
          type="text"
          className="materials-search"
          placeholder="Buscar materiales..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredMaterials.length === 0 ? (
        <div className="empty-materials">
          <div className="empty-icon">📭</div>
          <p>No se encontraron materiales</p>
          <span>Probá cambiando los filtros o términos de búsqueda</span>
        </div>
      ) : (
        <div className="materials-grid">
          {filteredMaterials.map((material: Material) => (
            <div
              key={material.id}
              className="material-card"
              onClick={() => setSelectedMaterial(material)}
            >
              <div className="material-card-icon">{typeIcons[material.type]}</div>
              <div className="material-card-content">
                <h3>{material.title}</h3>
                <div className="material-card-meta">
                  <span className={`type-badge ${material.type}`}>
                    {typeIcons[material.type]} {typeLabels[material.type]}
                  </span>
                  <span className="material-date">{material.date}</span>
                </div>
                <p className="material-materia">{material.materia}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedMaterial && (
        <div className="material-modal-overlay" onClick={() => setSelectedMaterial(null)}>
          <div className="material-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedMaterial(null)}>
              ✕
            </button>
            <div className="modal-icon">{typeIcons[selectedMaterial.type]}</div>
            <h2>{selectedMaterial.title}</h2>
            <div className="modal-meta">
              <span className={`type-badge ${selectedMaterial.type}`}>
                {typeLabels[selectedMaterial.type]}
              </span>
              <span className="modal-date">{selectedMaterial.date}</span>
            </div>
            <p className="modal-materia">{selectedMaterial.materia}</p>
            <p className="modal-descripcion">{selectedMaterial.descripcion}</p>
            {selectedMaterial.url && (
              <a
                href={selectedMaterial.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary modal-link"
              >
                Abrir recurso
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
