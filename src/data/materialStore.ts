import { useState, useCallback } from 'react';
import { MATERIALES } from './materials';

export type MaterialStatus = 'procesando' | 'listo' | 'error';

export interface Material {
  id: string;
  title: string;
  type: 'pdf' | 'texto' | 'link';
  date: string;
  materia: string;
  descripcion?: string;
  unit?: string;
  status: MaterialStatus;
  url?: string;
  content?: string;
  fileName?: string;
}

export function useMaterialStore() {
  const [materials, setMaterials] = useState<Material[]>(
    MATERIALES.map(m => ({ ...m, status: 'listo' as const }))
  );

  const addMaterial = useCallback((material: Omit<Material, 'id' | 'status' | 'date'>) => {
    const newMaterial: Material = {
      ...material,
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('es-AR'),
      status: 'procesando'
    };
    setMaterials(prev => [...prev, newMaterial]);
    
    // Simulate processing
    setTimeout(() => {
      setMaterials(prev => prev.map(m => 
        m.id === newMaterial.id ? { ...m, status: 'listo' } : m
      ));
    }, 2000);
    
    return newMaterial.id;
  }, []);

  const deleteMaterial = useCallback((id: string) => {
    setMaterials(prev => prev.filter(m => m.id !== id));
  }, []);

  return { materials, addMaterial, deleteMaterial };
}
