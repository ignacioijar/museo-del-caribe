<p align="center">
  <img src="assets/brand/museo-del-caribe.svg" alt="Museo del Caribe" width="400">
</p>

# Museo del Caribe — La memoria que se apagó

**V1.2.2 BETA · Videojuego narrativo independiente**

![Versión](https://img.shields.io/badge/versión-V1.2.2_Beta-b28b55)
![Historia](https://img.shields.io/badge/historia-completa-477f66)
![Plataforma](https://img.shields.io/badge/plataforma-Web-344e67)

![Museo del Caribe al atardecer, arte del menú principal](assets/concept/menu-atardecer-v072.webp)

> La memoria no se conserva sola. Una ciudad que recuerda puede volver a reclamar su patrimonio.

**[Jugar V1.2.2 Beta en el navegador](https://ignacioijar.github.io/museo-del-caribe/)**

## Acerca del juego

Aventura narrativa isométrica de exploración, investigación y restauración de la memoria cultural del Caribe colombiano, con una estética RPG pixel art.

En una Barranquilla recreada en 2026, un investigador entra al Museo del Caribe para recuperar sus memorias y comprender las circunstancias de su cierre. A través de testimonios, documentos, minijuegos y recuerdos del pasado, el jugador reúne seis fragmentos y reconstruye un expediente sobre la historia del museo.

El proyecto propone una reflexión sobre el patrimonio cultural, su sostenibilidad y el papel de la ciudadanía en su conservación. Es una obra narrativa independiente y no oficial; no representa al Museo del Caribe ni a sus administradores.

## Estado del desarrollo — V1.2.2 Beta

La etapa de prototipo narrativo ha concluido. La primera versión completa de la historia está implementada y el proyecto entra en **fase beta**, orientada a pruebas de juego, correcciones, calidad audiovisual y verificación de contenidos.

| Componente | Estado |
| --- | --- |
| Llegada, vestíbulo y seis salas | Implementados |
| Seis fragmentos de memoria y seis pistas | Implementados |
| Minijuegos, recuerdos y diálogos | Implementados |
| Reconstrucción final y desenlace | Implementados |
| Menú principal, identidad visual y créditos | Implementados |
| Guardado local y continuación de partida | Implementados |
| Pruebas de sintaxis y progresión en entorno simulado | Realizadas |
| Publicación web | V1.2.2 Beta · seguimiento en GitHub Actions |
| Validación integral en navegadores y dispositivos | Pendiente de completar |
| Pulido audiovisual y verificación documental | En fase beta |

La historia principal está completa en esta versión; la beta no implica que todos los recursos artísticos, datos históricos y funcionalidades hayan alcanzado su acabado definitivo.

## Cambios de la Beta

Consulta el [historial completo de versiones (CHANGELOG)](CHANGELOG.md), también disponible desde el menú principal del juego.

- Ascensor condicionado a la conversación con Samuel.
- Guardado inmediato de cada ficha del mapa ambiental.
- Recuperación de guardados antiguos afectados por el acceso prematuro.
- Reinicio del recuerdo pendiente al continuar una partida interrumpida.
- Créditos finales con regreso al desenlace.
- Identificación coherente de la beta.

V1.2.2 Beta: actualización de juego y refinamiento de la experiencia. Las pruebas automatizadas de navegador se registran en [GitHub Actions](https://github.com/ignacioijar/museo-del-caribe/actions/workflows/beta-regression.yml); los perfiles móviles emulados no sustituyen las pruebas en dispositivos físicos.

## El recorrido

| Sala | Mecánica principal |
| --- | --- |
| Naturaleza | Reconstruir el mapa ambiental del Caribe. |
| Gente | Escuchar testimonios y ordenar una línea de tiempo. |
| Palabra | Restaurar una grabación y recuperar relatos orales. |
| Acción | Reconstruir la bitácora de vigilancia y sus indicadores simulados. |
| Expresión | Reconectar el sistema audiovisual y superar un reto rítmico. |
| Gabriel García Márquez | Examinar documentos con la linterna y recuperar una nota oculta. |

El recorrido culmina con una secuencia de reconstrucción del museo, un desenlace y los créditos del equipo. Se puede seguir explorando después de completar la investigación.

## Cómo jugar

No requiere instalar dependencias, crear una cuenta ni utilizar npm.

- **En línea:** [abrir el videojuego](https://ignacioijar.github.io/museo-del-caribe/).
- **En local:** clonar el repositorio y ejecutar un servidor HTTP desde su raíz.

```bash
git clone https://github.com/ignacioijar/museo-del-caribe.git
cd museo-del-caribe
python -m http.server 8000
```

Abrir [http://localhost:8000](http://localhost:8000) en un navegador moderno con JavaScript habilitado.

### Controles

| Tecla o acción | Función |
| --- | --- |
| WASD / flechas | Desplazamiento |
| Clic en el suelo o en un objeto | Caminar o acercarse a una interacción |
| E | Interactuar / avanzar diálogo |
| F | Linterna |
| I | Archivo de Samuel |
| Tab | Expediente de investigación |
| Esc | Pausa / cerrar ventana |
| + / − | Zoom |
| A, S, D | Percusión durante el reto musical |

El juego incluye controles táctiles, opciones de cámara y un modo sin límite de tiempo para el reto rítmico. Incluye música original, grabaciones de voz, efectos de pasos y controles de volumen persistentes. La reproducción depende de la compatibilidad del navegador y de una interacción inicial.

### Partidas y pruebas

El progreso y las preferencias gráficas se guardan localmente en el navegador. El menú permite comenzar una investigación, continuar la partida o entrar en el **Modo desarrollador** para probar escenas de forma independiente sin modificar la partida guardada.

Los datos locales pueden perderse al borrar el almacenamiento del navegador o cambiar de dispositivo. Durante la beta, conviene conservar el mismo navegador y origen web para continuar una partida.

## Dirección artística

Arte original de inspiración RPG, escenarios isométricos, texturas procedurales, personajes pixel art y una portada ilustrada del museo al atardecer.

Se conservan los packs visuales Museo · Arte original, Clásico y JRPG GBA, con preferencias locales para personajes y materiales. Los escenarios son interpretaciones artísticas; no constituyen una reproducción arquitectónica exacta. Los sonidos de percusión son sintetizados y los recursos audiovisuales se seguirán refinando durante la beta.

## Equipo detrás de la memoria

**Creadores y desarrolladores de esta historia**

![Personajes pixel art del equipo de desarrollo](assets/concept/credits-v112.webp)

| Integrante | Cargo |
| --- | --- |
| Ignacio Acuña | Dirección y desarrollo |
| Angeles Castaño | Diseño narrativo y contenidos |
| María José Paternina | Investigación y guion |
| Karina de la Hoz | Dirección artística y diseño visual |
| Liz Amador | Producción y pruebas de juego |

## Estructura técnica

```text
index.html              Menú, integración de capítulos y progresión narrativa
src/
  game.js               Motor isométrico, movimiento, diálogos y estado base
  style.css             Interfaz base
  visual-packs.js       Configuración de packs visuales
assets/
  brand/                Identidad gráfica
  concept/              Wallpaper y arte de créditos
  sprites/              Personajes y recursos gráficos
  textures/             Texturas de escenarios
```

Tecnologías: HTML5, CSS, JavaScript, Canvas 2D, Web Audio API, síntesis de voz del navegador y almacenamiento local. Publicación estática mediante GitHub Pages desde `main`.

## Próximos pasos de la beta

- Pruebas completas de navegación, minijuegos, guardado y desenlace.
- Corrección de errores y optimización para computadores y dispositivos móviles.
- Renovación gráfica de escenarios, sprites y animaciones.
- Refinamiento de música, efectos, voces y cinemáticas.
- Revisión de accesibilidad y usabilidad.
- Verificación de cifras, fechas y fuentes históricas.
- Evaluación de futuras expansiones y ramificaciones narrativas.

## Contexto histórico y ficción

El juego combina referencias a hechos y espacios reales con personajes, diálogos, recuerdos y situaciones dramatizados. Los índices de la bitácora son simulaciones, no estadísticas del museo. Las cifras financieras incluidas en el expediente se presentan con su contexto temporal y requieren revisión documental; no constituyen un balance actualizado ni una auditoría.

La pregunta central de la obra se mantiene abierta: **¿Quién responde hoy por el Museo del Caribe?**

## Reportar errores

Usar [Issues del repositorio](https://github.com/ignacioijar/museo-del-caribe/issues) para describir la escena, los pasos para reproducir el problema, el navegador, el dispositivo y, cuando sea posible, una captura de pantalla. Evitar incluir datos personales o información privada.

---

**Museo del Caribe — La memoria que se apagó · V1.2.2 Beta**
