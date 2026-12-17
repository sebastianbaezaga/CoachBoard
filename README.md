# 🏀 CoachBoard

Pizarra táctica y planificador de entrenamientos de baloncesto para entrenadores.

## Funciones

- **Pizarra**: cancha completa FIBA (28×15 m), media cancha 3x3 (15×11 m) o lienzo en blanco.
- Fichas de ataque (1–5), defensa (X1–X5), balón, conos y entrenador; arrastrables con ratón o dedo.
- Formaciones rápidas 5 vs 5 y 3 vs 3.
- Herramientas de dibujo con notación de baloncesto: corte (flecha), pase (discontinua), bote (zig-zag), bloqueo (línea en T), lápiz libre y borrador. 6 colores. Deshacer (Ctrl+Z).
- **Jugadas por pasos** con animación de la secuencia; guardar/cargar jugadas; exportar PNG.
- **Biblioteca de ejercicios** (35 incluidos) con filtros por categoría, nivel y búsqueda; el entrenador puede crear los suyos.
- **Planificador**: escribe qué quieres trabajar ("mejorar el tiro y la defensa del pick and roll"), elige duración, nivel, jugadores e intensidad, y genera una sesión completa (calentamiento → parte principal → juego → vuelta a la calma) con material necesario. Imprimible.
- Todo se guarda en el navegador (localStorage). Funciona en PC, tablet y móvil.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera /dist
```

Stack: React 18 + TypeScript + Vite, Konva (react-konva) para la pizarra, Zustand para el estado.

## Estructura

```
src/
  board/      Pizarra: Board.tsx (lienzo + herramientas), Court.tsx (medidas FIBA), Shapes.tsx (fichas y trazos)
  data/       drills.ts → biblioteca de ejercicios
  drills/     Biblioteca y formulario de ejercicios propios
  planner/    generate.ts (motor de sugerencias) + Planner.tsx
  store.ts    Estado global persistido
  geometry.ts Medidas, formaciones y utilidades
```

## Publicar en GitHub + Vercel

```bash
git init && git add . && git commit -m "CoachBoard inicial"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/coachboard.git
git push -u origin main
```

En [vercel.com](https://vercel.com) → **Add New → Project** → importa el repositorio. Vercel detecta Vite solo
(build `npm run build`, salida `dist`). Cada `git push` vuelve a desplegar.

## Siguientes pasos sugeridos

- Cuentas y sincronización entre dispositivos (Supabase o Firebase: auth + tabla `plays` y `drills`).
- PWA instalable y offline (`vite-plugin-pwa`).
- Diagrama propio por ejercicio (vincular un ejercicio a una jugada de la pizarra).
- Plantilla de jugadores con nombres/dorsales, calendario de sesiones y asistencia.
- Exportar jugada animada a GIF/MP4 y compartir por enlace.
- Sugerencias con IA (API de Claude) a partir del texto libre del entrenador.
