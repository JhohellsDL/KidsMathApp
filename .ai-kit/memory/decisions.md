# decisions

Decisiones de arquitectura: fecha, contexto, decisión, motivo y estado.

## 2026-12-12 — Estructura Feature-First en `src/features/<feature>/presentation/`
- **Contexto**: Las pantallas vivían en `src/app/screens/` separadas de sus subcomponentes, hooks y constantes en `src/ui/components/<feature>/`, mezclando lógica de estado/stores dentro de carpetas de componentes visuales y re-exportando componentes exclusivos en el barrel global `src/ui/components/index.ts`.
- **Decisión**: Adoptar estructura modular `src/features/<nombre>/presentation/{components/, hooks/, <Feature>Screen.tsx}` con punto de entrada `src/features/<nombre>/index.ts` e inyección de dependencias con valor por defecto en hooks, comenzando por `home` y migrando progresivamente el resto (`game`, `progress`, `result`) cuando se intervengan. Reservar `src/ui/components/` únicamente para componentes reutilizables compartidos.
- **Motivo**: Mejorar cohesión por funcionalidad, separar componentes visuales puros de hooks con lógica/stores, facilitar pruebas unitarias aisladas y mantener consistencia con `craft-architecture`.
- **Estado**: Vigente.
