# Proposal: Migrar campus_virtual_tamagotchi.html a React + TypeScript + Vite

## Intent

Migrar el archivo HTML vanilla `campus_virtual_tamagotchi.html` (52KB) a una aplicación React + TypeScript + Vite. El objetivo es mejorar la mantenibilidad del código, separar responsabilidades en componentes, y facilitar futuras extensiones sin perder la experiencia de usuario actual.

## Scope

### In Scope
- Inicializar proyecto Vite con template React + TypeScript
- Convertir TODOS los estilos CSS a CSS Modules o variables CSS globales (preservando valores exactos)
- Convertir el state management vanilla JS (useState, useEffect, custom hooks)
- Crear estructura de componentes: TopNav, Sidebar, ContentArea, ChatButton, ChatPanel
- Crear páginas: PersonalPage, ActivitiesPage, AssignmentPage
- Implementar sistema de mascota virtual: estado, XP/level progression, achievements, tienda
- Implementar sistema de chat: lista de mensajes, typing indicator, quick replies, integración con AI
- Preservar colores, spacing, border-radius y fuentes originales

### Out of Scope
- Backend API (solo frontend, integración AI es demo client-side)
- Sistema de autenticación/usuarios
- Persistencia de datos (localStorage opcional)
- Optimización responsive para móvil (desktop-first)
- Features adicionales más allá del UI original

## Capabilities

### New Capabilities
- `virtual-pet-system`: Sistema completo de mascota virtual con estadísticas, niveles y tienda de cosméticos
- `ai-chat-integration`: Chat con AI usando Anthropic Messages API (client-side demo)
- `xp-progression`: Sistema de XP y levels con logros y notificaciones toast

### Modified Capabilities
- Ninguno — es una migración pura del UI existente

## Approach

1. **Setup**: Inicializar Vite + React + TypeScript con el template oficial
2. **Estructura**: Crear carpeta `components/` con cada componente en archivo propio
3. **Estilos**: Extraer todas las CSS variables del original, mantener global CSS con nombres originales
4. **State**: Reemplazar variables globales vanilla con React hooks (`useState`, `useEffect`, `useContext`)
5. **Routing**: Usar React Router para navegación entre las 3 páginas
6. **Integración AI**: Mantener fetch a Anthropic API desde el cliente (demo)

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `campus_virtual_tamagotchi.html` | Source | Archivo HTML original a migrar |
| `src/components/` | New | Componentes React (TopNav, Sidebar, ChatPanel, etc.) |
| `src/pages/` | New | Páginas (Personal, Activities, Assignment) |
| `src/hooks/` | New | Custom hooks para pet, chat, XP |
| `src/styles/` | New | CSS variables y globales |
| `src/App.tsx` | New | Router y layout principal |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Pérdida de visual fidelity | Medium | Copiar valores exactos del CSS original línea por línea |
| Errores de build | Low | Usar template oficial Vite con TypeScript |
| API key expuesta | High | Implementar sanitización de variables de entorno, warning en consola |
| State management reactivo | Medium | Testear cada interacción con useEffect dependencias correctas |

## Rollback Plan

1. Mantener archivo HTML original como backup en `backup/`
2. Si build falla, ejecutar `npm run dev` para debuggear
3. Si hay regression visual, comparar CSS output con original
4. Rollback: eliminar carpeta `src/` y restaurar HTML original

## Dependencies

- Node.js 18+
- Anthropic API key (para demo de chat AI)
- Git (para control de versiones durante migración)

## Success Criteria

- [ ] `npm run build` completa sin errores
- [ ] Las 3 páginas renderizan con layout exacto al original
- [ ] Chat panel abre/cierra y tabs cambian correctamente
- [ ] Pet view muestra stats, achievements y selector de mascota
- [ ] Shop view muestra items con precios y funcionalidad buy/equip
- [ ] Sistema XP funciona (award XP, level up, toast)
- [ ] Todos los colores y estilos CSS coinciden exactamente
- [ ] Sin console errors en producción