---
title: Gravação e publicação
---

Ative **HTML replay recording** antes da partida. Depois, abra o replay e confira a pontuação final e os eventos. Antes de publicar, verifique o que a organização permite compartilhar.

[Eventos da partida e exportação em CSV](/docs/match-studio/events/) · [Revisão do mapa](/docs/match-studio/map-review/) · [Arquivos salvos](/docs/match-studio/files/)

Envie a pasta `recording/` inteira para um servidor web. Adapte a URL do exemplo à partida. A página de resultados pode ler `match-result.json` para mostrar a pontuação.

```html
<iframe src="/matches/example/recording/replay.html"
        title="Erebus 3D" loading="lazy" allowfullscreen
        style="width:100%;height:720px;border:0"></iframe>
```

Abra a página publicada em um navegador com WebGL e conexão com a internet. Teste a reprodução e os saltos para outros trechos com as mesmas permissões de acesso do público.

[Replay em 3D](/docs/match-studio/replay/) · [Configurações da competição](/docs/competition/organizers/)
