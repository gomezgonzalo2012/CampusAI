import { useState } from 'react';
import { usePetContext } from '../../context/PetContext';

interface PetSelectModalProps {
  onClose: () => void;
}

export function PetSelectModal({ onClose }: PetSelectModalProps) {
  const { setPetType, pet } = usePetContext();
  const [selected, setSelected] = useState<'dog' | 'cat'>(pet.type);

  const handleConfirm = () => {
    setPetType(selected);
    onClose();
  };

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'white',
      display: 'flex',
      flexDirection: 'column',
      padding: '16px',
      zIndex: 10,
    }}>
      <div className="pet-select">
        <h3>Elegí tu compañero de estudio</h3>
        <p>Te acompañará en todo el campus y crecerá con tus logros</p>
        <div className="pet-options">
          <div
            className={`pet-option ${selected === 'dog' ? 'selected' : ''}`}
            onClick={() => setSelected('dog')}
          >
            <div className="pet-option-emoji">🐶</div>
            <div className="pet-option-name">Perro</div>
            <div className="pet-option-desc">Leal y entusiasta</div>
          </div>
          <div
            className={`pet-option ${selected === 'cat' ? 'selected' : ''}`}
            onClick={() => setSelected('cat')}
          >
            <div className="pet-option-emoji">🐱</div>
            <div className="pet-option-name">Gato</div>
            <div className="pet-option-desc">Curioso e independiente</div>
          </div>
        </div>
        <button className="choose-btn" onClick={handleConfirm}>
          ¡Elegir compañero!
        </button>
      </div>
    </div>
  );
}
