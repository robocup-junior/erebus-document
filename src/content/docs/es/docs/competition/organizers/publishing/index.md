---
title: Grabación y publicación
---

Activa **HTML replay recording** antes de la partida. Al terminar, abre la repetición y comprueba la puntuación final y los eventos. Antes de publicar, consulta los permisos de difusión de la organización.

[Eventos de la partida y exportación a CSV](/docs/match-studio/events/) · [Revisión del mapa](/docs/match-studio/map-review/) · [Archivos guardados](/docs/match-studio/files/)

Sube la carpeta `recording/` completa a un servidor web. Adapta la URL del ejemplo a tu partida. La página de resultados puede leer `match-result.json` para mostrar la puntuación.

```html
<iframe src="/matches/example/recording/replay.html"
        title="Erebus 3D" loading="lazy" allowfullscreen
        style="width:100%;height:720px;border:0"></iframe>
```

Abre la página publicada en un navegador con WebGL y conexión a Internet. Prueba la reproducción y los saltos en el tiempo con los mismos permisos que el público.

[Repetición en 3D](/docs/match-studio/replay/) · [Configuración de la competición](/docs/competition/organizers/)
