// src/data/dashboardData.ts

export interface Student {
  id: string;
  name: string;
  avatar: string; // initials like "JD", "MG"
  status: 'verde' | 'amarillo' | 'rojo';
  temasDominados: string[];
  temasConDudas: string[];
  actividadReciente: string;
  necesitaApoyo: boolean;
}

export interface GlobalMetrics {
  comprehensionLevel: 'alto' | 'medio' | 'bajo';
  porcentajeAlto: number;
  porcentajeMedio: number;
  porcentajeBajo: number;
  temasDudosos: { tema: string; cantidad: number }[];
  ultimoAnalisis: string;
}

export const MOCK_STUDENTS: Student[] = [
  { id: '1', name: 'Juan Díaz', avatar: 'JD', status: 'verde', temasDominados: ['Punteros', 'Funciones'], temasConDudas: ['Hashing'], actividadReciente: '3 mensajes hoy', necesitaApoyo: false },
  { id: '2', name: 'María García', avatar: 'MG', status: 'amarillo', temasDominados: ['Arrays'], temasConDudas: ['Punteros', 'Estructuras'], actividadReciente: '1 mensaje ayer', necesitaApoyo: false },
  { id: '3', name: 'Pedro López', avatar: 'PL', status: 'rojo', temasDominados: [], temasConDudas: ['Todo'], actividadReciente: '0 mensajes', necesitaApoyo: true },
  { id: '4', name: 'Ana Martínez', avatar: 'AM', status: 'verde', temasDominados: ['SQL', 'Punteros', 'Hashing'], temasConDudas: [], actividadReciente: '5 mensajes hoy', necesitaApoyo: false },
  { id: '5', name: 'Carlos Ruiz', avatar: 'CR', status: 'amarillo', temasDominados: ['Arrays', 'Listas'], temasConDudas: ['Grafos'], actividadReciente: '2 mensajes hace 2 días', necesitaApoyo: false },
  { id: '6', name: 'Laura Fernández', avatar: 'LF', status: 'verde', temasDominados: ['Punteros', 'SQL', 'Complejidad'], temasConDudas: ['Estructuras'], actividadReciente: '4 mensajes hoy', necesitaApoyo: false },
];

export const MOCK_METRICS: GlobalMetrics = {
  comprehensionLevel: 'medio',
  porcentajeAlto: 40,
  porcentajeMedio: 35,
  porcentajeBajo: 25,
  temasDudosos: [
    { tema: 'Punteros', cantidad: 12 },
    { tema: 'Hashing', cantidad: 8 },
    { tema: 'Estructuras de datos', cantidad: 6 },
    { tema: 'Complejidad algorítmica', cantidad: 5 },
    { tema: 'Grafos', cantidad: 4 },
  ],
  ultimoAnalisis: 'Hoy, 10:30 AM',
};
