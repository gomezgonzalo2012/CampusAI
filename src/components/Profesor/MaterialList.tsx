import { useState } from 'react';
import type { Material, MaterialStatus } from '../../data/materialStore';
import { useMaterialStore } from '../../data/materialStore';

const typeIcons = {
  pdf: '📄',
  texto: '📝',
  link: '🔗',
};

const typeLabels = {
  pdf: 'PDF',
  texto: 'Texto',
  link: 'Link',
};

function StatusIndicator({ status }: { status: MaterialStatus }) {
  if (status === 'procesando') {
    return <span className="status-indicator procesando">⟳</span>;
  }
  if (status === 'listo') {
    return <span className="status-indicator listo">✓</span>;
  }
  return <span className="status-indicator error">✕</span>;
}

export function DeleteModal({ materialName, onConfirm, onCancel }: {
  materialName: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h3>Eliminar material</h3>
        <p>¿Estás seguro de eliminar "{materialName}"?</p>
        <div className="modal-buttons">
          <button onClick={onCancel}>Cancelar</button>
          <button className="btn-danger" onClick={onConfirm}>Eliminar</button>
        </div>
      </div>
    </div>
  );
}

export function MaterialList() {
  const { materials, deleteMaterial } = useMaterialStore();
  const [deleteTarget, setDeleteTarget] = useState<Material | null>(null);

  function handleDeleteConfirm() {
    if (deleteTarget) {
      deleteMaterial(deleteTarget.id);
      setDeleteTarget(null);
    }
  }

  return (
    <div className="material-list">
      <h2>Materiales cargados</h2>
      {materials.length === 0 ? (
        <div className="empty-materials">
          <div className="empty-icon">📭</div>
          <p>No hay materiales</p>
          <span>Subí tu primer material usando el formulario above</span>
        </div>
      ) : (
        <div className="materials-grid">
          {materials.map((material: Material) => (
            <div key={material.id} className="material-card">
              <div className="material-card-icon">{typeIcons[material.type]}</div>
              <div className="material-card-content">
                <h3>{material.title}</h3>
                <div className="material-card-meta">
                  <span className={`type-badge ${material.type}`}>
                    {typeIcons[material.type]} {typeLabels[material.type]}
                  </span>
                  {material.unit && <span className="material-unit">{material.unit}</span>}
                  <StatusIndicator status={material.status} />
                </div>
                <p className="material-materia">{material.materia}</p>
              </div>
              <button 
                className="delete-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setDeleteTarget(material);
                }}
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      )}
      
      {deleteTarget && (
        <DeleteModal
          materialName={deleteTarget.title}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
