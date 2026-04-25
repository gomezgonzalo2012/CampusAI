interface KnowledgeItem {
  keywords: string[];
  materialId: string;
  response: string;
}

const KNOWLEDGE_BASE: KnowledgeItem[] = [
  {
    keywords: ['puntero', 'punteros', 'apuntar', 'dirección de memoria', '*'],
    materialId: '1',
    response: 'Basándome en el material "Guía de ejercicios - Punteros": Los punteros son variables que almacenan direcciones de memoria. En C, puedes declararlos con tipo* nombrePtr. Ejemplo: int* ptr; Para obtener la dirección de una variable usás &variable, y para acceder al valor usás *ptr. Los punteros son fundamentales para trabajar con arrays y estructuras dinámicas.',
  },
  {
    keywords: ['hash', 'hashing', 'tabla hash', 'función hash'],
    materialId: '5',
    response: 'Según "Explicación: Hashing y tablas hash": Una función hash transforma una clave en un índice de tabla. Ejemplo: h(clave) = clave % tamaño_tabla. Las colisiones ocurren cuando dos claves generan el mismo índice y se resuelven con encadenamiento o direccionamiento abierto.',
  },
  {
    keywords: ['sql', 'consulta', 'select', 'base de datos'],
    materialId: '8',
    response: 'Según "Introducción a SQL": SQL es el lenguaje para manejar bases de datos relacionales. Consultas básicas: SELECT columna FROM tabla WHERE condición; INSERT INTO tabla (col1, col2) VALUES (val1, val2); UPDATE tabla SET col=valor WHERE condición; DELETE FROM tabla WHERE condición;',
  },
  {
    keywords: ['complejidad', 'o(n)', 'notación big-o', 'ordenamiento', 'algoritmo'],
    materialId: '3',
    response: 'Según "Resumen: Complejidad algorítmica": La notación O(n) describe el peor caso. O(1) = constante, O(log n) = logarítmico, O(n) = lineal, O(n²) = cuadrático. Para ordenar: Bubble sort O(n²), Merge sort O(n log n), Quick sort O(n²) promedio.',
  },
  {
    keywords: ['estructura', 'datos', 'lista', 'árbol', 'grafo'],
    materialId: '2',
    response: 'Según "Apunte teórica: Estructuras de datos": Las estructuras fundamentales son: Lista enlazada (cada nodo apunta al siguiente), Árbol binario (cada nodo tiene hasta 2 hijos), Grafo (vértices conectados por aristas). Su elección depende del acceso que necesites: arrays para acceso rápido, listas para inserción eficiente.',
  },
];

export function getRAGResponse(question: string): string {
  const lowerQ = question.toLowerCase();

  for (const item of KNOWLEDGE_BASE) {
    for (const keyword of item.keywords) {
      if (lowerQ.includes(keyword)) {
        return item.response;
      }
    }
  }

  return 'No tengo información sobre eso en el material disponible. Podés consultar la sección de materiales de estudio o preguntar al profesor.';
}