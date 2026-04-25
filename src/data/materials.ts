export type MaterialType = 'pdf' | 'texto' | 'link';

export interface Material {
  id: string;
  title: string;
  type: MaterialType;
  date: string;
  materia: string;
  descripcion: string;
  url?: string;
}

export const MATERIALES: Material[] = [
  {
    id: '1',
    title: 'Guía de ejercicios - Punteros',
    type: 'pdf',
    date: '15/04/2026',
    materia: 'Algorítmica y Programación II',
    descripcion: 'Ejercicios prácticos sobre manipulación de punteros en C',
  },
  {
    id: '2',
    title: 'Apunte teórica: Estructuras de datos',
    type: 'pdf',
    date: '10/04/2026',
    materia: 'Algorítmica y Programación II',
    descripcion: 'Teoría sobre listas enlazadas, árboles y grafos',
  },
  {
    id: '3',
    title: 'Resumen: Complejidad algorítmica',
    type: 'texto',
    date: '18/04/2026',
    materia: 'Algorítmica y Programación II',
    descripcion: 'Resumen de notación O(n), O(log n) y análisis de algoritmos',
  },
  {
    id: '4',
    title: 'Video: Introducción a punteros',
    type: 'link',
    date: '12/04/2026',
    materia: 'Algorítmica y Programación II',
    url: 'https://youtube.com/watch?v=...',
    descripcion: 'Video explicativo sobre el concepto de punteros en C',
  },
  {
    id: '5',
    title: 'Explicación: Hashing y tablas hash',
    type: 'texto',
    date: '20/04/2026',
    materia: 'Algorítmica y Programación II',
    descripcion: 'Conceptos básicos de funciones hash y colisiones',
  },
  {
    id: '6',
    title: 'Artículo: Algoritmos de ordenamiento',
    type: 'link',
    date: '14/04/2026',
    materia: 'Algorítmica y Programación II',
    url: 'https://...',
    descripcion: 'Artículo sobre los principales algoritmos de ordenamiento',
  },
  {
    id: '7',
    title: 'Práctico 1 resuelto',
    type: 'pdf',
    date: '08/04/2026',
    materia: 'Bases de Datos I',
    descripcion: 'Solución al práctico de modelado entidad-relación',
  },
  {
    id: '8',
    title: 'Introducción a SQL',
    type: 'texto',
    date: '05/04/2026',
    materia: 'Bases de Datos I',
    descripcion: 'Conceptos básicos de consultas SELECT, INSERT, UPDATE',
  },
];
