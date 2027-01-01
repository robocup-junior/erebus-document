---
title: Replay em 3D
---

A gravação começa quando o robô e o HUD estão prontos. O Erebus conclui a gravação no fim da partida, mesmo quando o tempo acaba ou você clica em **Give up** ou **Reset**.

Com **HTML replay recording** ativado (por padrão), abra `recording/replay.html` na pasta da partida em `match-results`. O visualizador precisa de acesso à internet e WebGL. Arraste o marcador da linha do tempo até um evento e gire ou amplie a imagem para verificar a posição do robô.

<img src="/images/erebus/replay-playback.gif" alt="Como avançar, voltar e mudar o ângulo de visão no replay em 3D" width="900" height="750" loading="lazy" decoding="async" />

Volte até pouco antes de uma penalidade. A lista de eventos acompanha a reprodução. Compare os pontos em campo, o bônus de saída e o bônus de mapa para conferir o total.

Se o visualizador ficar em branco, confira o WebGL e a conexão com a internet. Você também pode disponibilizar a pasta de gravação inteira por HTTP ou HTTPS.

[Eventos da partida e exportação em CSV](/docs/match-studio/events/) · [Arquivos salvos](/docs/match-studio/files/) · [Gravação e publicação](/docs/competition/organizers/publishing/)
