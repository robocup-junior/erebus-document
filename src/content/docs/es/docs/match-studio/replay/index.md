---
title: Repetición en 3D
---

La grabación empieza cuando el robot y el HUD están listos. Erebus termina de guardarla al acabar la partida, incluso si se agota el tiempo o pulsas **Give up** o **Reset**.

Con **HTML replay recording** activado (por defecto), abre `recording/replay.html` en la carpeta de la partida dentro de `match-results`. El visor necesita conexión a internet y WebGL. Arrastra el cursor de la línea de tiempo hasta un evento y gira o amplía la vista para comprobar la posición del robot.

<img src="/images/erebus/replay-playback.gif" alt="Cómo avanzar, retroceder y cambiar la vista en la repetición 3D" width="900" height="750" loading="lazy" decoding="async" />

Retrocede hasta justo antes de una penalización. La lista de eventos se sincroniza con la reproducción. Compara la puntuación del campo y las bonificaciones por salida y por mapa para comprobar el total.

Si el visor queda en blanco, comprueba WebGL y la conexión a Internet. También puedes servir la carpeta de grabación completa por HTTP o HTTPS.

[Eventos de la partida y exportación a CSV](/docs/match-studio/events/) · [Archivos guardados](/docs/match-studio/files/) · [Grabación y publicación](/docs/competition/organizers/publishing/)
