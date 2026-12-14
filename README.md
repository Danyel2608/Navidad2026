# Navidad en familia — componentes React

## Instalación
```bash
npm install
npm run dev
```
Abre la URL que muestra Vite, normalmente http://localhost:5173.

## Compilar
```bash
npm run build
```

## Arquitectura
- `App.jsx`: estado global, jugadores, puntos y navegación.
- `components/`: cabecera, portada, estadísticas, jugadores, clasificación, tarjetas y pantalla de juego.
- `games/`: un componente independiente por minijuego.
- `data/games.js`: preguntas y retos editables.
- `style.css`: estilos y adaptación responsive.

Los jugadores y puntuaciones se guardan en `localStorage` del navegador. La primera versión está pensada para una única pantalla compartida; no sincroniza móviles distintos.
