# Museo del Caribe — La memoria que se apagó

Demo isométrica 0.4.2. Prototipo narrativo no oficial.

## Ejecutar
Abre `index.html` o ejecuta `python -m http.server 8000` desde esta carpeta y visita http://localhost:8000. No requiere npm.

WASD/flechas o clic para caminar; E interactuar; F linterna; I archivo; Tab expediente; Esc pausa.

## Estructura
- `src/game.js`: render, movimiento, diálogos, minijuego y estado.
- `src/style.css`: interfaz.
- `assets/textures/`: PNG de 32×32; variantes para vestíbulo, naturaleza y recuerdo.
- `assets/sprites/`: sprites transparentes.
- `assets/concept/`: portada artística provisional.

## Publicar en GitHub Pages
Crea un repositorio independiente, sube el contenido de esta carpeta, ve a Settings > Pages > Deploy from a branch, selecciona `main` y `/ (root)`. Revisa la visibilidad antes de publicar.

## Alcance
Vestíbulo y Sala de la Naturaleza jugables, seis fichas, un recuerdo y un fragmento. Texturas originales generadas proceduralmente; personajes y arquitectura aún provisionales. Las pistas pertenecen a la narrativa ficticia; los datos históricos deben verificarse antes de la versión pública. No se incluyen documentos internos.

## Packs visuales
En el inicio o la pausa puedes elegir Museo · Arte original (predeterminado), Clásico 0.3 o JRPG GBA, y combinar personajes y materiales independientemente. La preferencia se conserva localmente. `src/visual-packs.js` contiene sprites originales y materiales procedurales, sin recursos extraídos de juegos comerciales.

El pack Museo utiliza tres sprites derivados del arte conceptual propio (Investigador, Samuel y Katia); Ramón conserva su diseño JRPG y los materiales son los del pack GBA. Animación y orientaciones completas pendientes. La versión 0.4.2 inicializa una nueva preferencia local para mostrar el arte original de forma predeterminada.
