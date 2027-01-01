---
title: Prepararse para una competición
description: Una lista de comprobación para prepararte para una competición de RoboCupJunior Rescue Simulation.
---

Esta página es una guía para la competición internacional con las reglas de 2027. Las competiciones locales y regionales pueden ser diferentes, así que consúltalo con tu organizador. Las [reglas](/docs/rules/) oficiales se aplican siempre.

## Requisitos del equipo {#team-requirements}

En el campeonato internacional de Rescue, cada equipo debe tener **entre 2 y 4 estudiantes de 14 a 19 años** cumplidos a 1 de julio de 2027. Cada integrante debe poder explicar su función técnica. El equipo debe inscribir al menos a un mentor júnior que tenga 19 años o más en esa fecha, asista a la competición y esté localizable durante todo el evento. Si van a asistir menos de dos estudiantes, avisa cuanto antes a la organización.

## Calendario {#timeline}

| Cuándo | Qué |
|---|---|
| Durante todo el año | Sigue la [página del evento](/docs/events/upcoming-events/) y el [foro](https://junior.forum.robocup.org/), donde se publican las aclaraciones |
| Al menos 4 semanas antes | Los organizadores dan instrucciones sobre el formulario web para preparar las entrevistas |
| 3 semanas antes del primer día | Fecha límite de los documentos |
| Día de montaje | Llega pronto a la sede para el registro, las entrevistas y las reuniones de equipos |
| Cada ronda | Los mundos se revelan justo antes de las partidas. Los programas no pueden cambiar después de la fecha límite de cada ronda. |
| Después de las rondas puntuables | Technical Challenge (desafío técnico) |

## Documentos que hay que enviar {#documents-to-submit}
Las plantillas y las rúbricas están en el [sitio web de la comunidad RCJ Rescue](https://rescue.rcj.cloud/).

- [ ] **Technical Description Paper (TDP).** Sigue al pie de la letra las instrucciones del formulario web o la plantilla PDF para evitar recibir 0 puntos.
- [ ] **Póster,** como archivo y como póster físico en la sede, no más grande que A1.
- [ ] **Vídeo** que muestre tu proyecto.
- [ ] **Vídeo servidor-cliente:** un vídeo corto que muestre cómo ejecutas tu controlador en un mapa de ejemplo con la configuración servidor-cliente.
- [ ] **Código fuente** y el **formulario web** para las entrevistas.
- [ ] El reglamento general (§1.4.3) exige una lista de materiales (BOM). Consulta a la organización cómo presentarla para el robot simulado.
- [ ] Reconoce la autoría de las obras ajenas y respeta sus licencias. Indica el nombre y el uso de cada herramienta de IA generativa empleada para crear código o documentación. Se exceptúan la edición, la corrección gramatical y la traducción al inglés (§1.4.6).

## Configuración de la competición {#competition-setup}
Las partidas se juegan con una configuración servidor-cliente: los organizadores ejecutan el servidor de la partida y ofrecen una toma RJ-45, y tu programa se ejecuta en tu ordenador. Consulta [Remote Controller](/docs/competition/remote-controller/).

Trae:

- [ ] Un ordenador con tu programa y todas sus bibliotecas instaladas, y Webots R2025a
- [ ] Un cable Ethernet, y un adaptador si tu ordenador lo necesita
- [ ] El archivo `.json` de tu robot, si tienes un robot personalizado
- [ ] El póster físico

## Ajustes de OpenGL {#opengl-settings}
Salvo que los organizadores anuncien lo contrario, se usan los siguientes ajustes. Afectan a lo que ven las cámaras, así que haz pruebas con ellos. Los encontrarás en la pestaña OpenGL de las preferencias de Webots.

[Guía para organizadores](/docs/competition/organizers/)

| Ajuste | Valor |
|---|---|
| Ambient Occlusion | Low |
| Texture Quality | Low |
| Max Texture Filtering | 4 |
| Shadows | Disabled |
| Anti-aliasing | Disabled |

## Probar tu robot {#testing-your-robot}
- [ ] Probar en todos los mundos incluidos, sobre todo en los cuatro mundos `2027_`, que incluyen baldosas de contacto y marcas falsas.
- [ ] Crea tus propios mapas con el [World Editor](/docs/tools/world-editor/), con las cuatro áreas.
- [ ] Comprobar la partida completa: ¿llega hasta el final, reemplaza la batería a tiempo, envía el mapa y vuelve al inicio?
- [ ] Prueba qué pasa después de una falta de progreso (Lack of Progress).
- [ ] Haz pruebas en el ordenador que vas a llevar y con los ajustes de OpenGL de arriba.

## Durante la competición {#during-the-competition}
- Solo el capitán y el cocapitán pueden acceder a la zona de competición, salvo que un árbitro diga lo contrario.
- El árbitro maneja la simulación. No puedes tocar el equipo de la partida una vez que empieza.
- Los mentores no pueden ayudar durante la competición.
- Durante la competición, no aceptes ayuda a distancia de personas ajenas al equipo sobre el robot, el código o la estrategia.
- Prepárate para explicar tu trabajo: cada miembro del equipo debe tener un papel técnico y saber cómo funciona.

## Puntuación final {#final-score}
Divide la puntuación de campo de cada ronda por la mejor puntuación de esa ronda. Descarta el resultado normalizado más bajo o los más bajos y calcula la media del resto. Normaliza por separado cada rúbrica y el desafío técnico dividiendo por el mejor resultado de cada categoría.

| Parte | Peso | Contenido |
|---|---|---|
| Puntuación en el campo | 0,6 | Media de las puntuaciones normalizadas en el campo. Se descartan la peor ronda o las peores rondas. |
| Rúbricas | 0,2 | TDP (0,6), vídeo (0,2), póster (0,2) |
| Technical Challenge | 0,2 | Minitareas anunciadas en la competición, que se resuelven reprogramando tu robot en un tiempo limitado |

Los empates se resuelven según la media de las puntuaciones normalizadas en el campo. El SuperTeam Challenge es un evento aparte con su propio premio.
