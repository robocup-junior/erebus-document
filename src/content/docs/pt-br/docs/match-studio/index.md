---
title: Match Studio
---

Ao carregar um mundo, o Match Studio abre no navegador. Se isso não acontecer, clique com o botão direito em Main Supervisor no Webots e selecione **Show Robot Window**.

[Configuração do robô](/docs/match-studio/robot-setup/) · [Configurações avançadas](/docs/match-studio/advanced-setup/) · [Mundos](/docs/match-studio/worlds/)

![A janela de controle durante uma partida, com os eventos da partida](../../../docs/getting-started/control_window_running.png)

| Parte | Uso |
|---|---|
| Mundo e estado | O nome do mundo e o estado da partida: Ready, Running, Paused ou Finished |
| Pontuação | A pontuação atual |
| **Robot battery** | O nível de bateria do robô. Abaixo de 20%, mostra "Low battery". Veja [Bateria](/docs/programming/battery/). |
| **Simulation remaining** | O tempo de partida restante. **Real-world allowance** mostra quanto tempo real resta a mais que o tempo de partida. A partida termina quando qualquer um dos dois acaba. |
| **Match events** | O histórico da partida, do mais recente para o mais antigo. **Export CSV** salva o histórico em um arquivo. |

Abra um painel de configuração por vez. Use o botão no canto superior direito para abrir uma janela compacta. Se ela não aparecer, permita pop-ups.

## Controles da partida {#match-controls}

![Os controles da partida](../../../docs/getting-started/match-controls.png)

| Botão | Uso |
|---|---|
| **Run match** | Inicia a partida. O robô aparece no mundo e seu programa começa. |
| **Pause** | Para o robô temporariamente. Clique em **Run match** para continuar. |
| **Relocate** | Declara uma falta de progresso: o robô volta ao último ponto de controle alcançado, e você perde 5 pontos |
| **Reset** | Reinicia a partida e o mundo |
| **Give up** | Encerra a partida |
| **Save map** | Salva o resultado do mapa que seu robô enviou e o abre. Veja [Enviar o mapa](/docs/programming/map-bonus/). |

**Antes de clicar em Reset**

[Eventos da partida e exportação em CSV](/docs/match-studio/events/) · [Replay em 3D](/docs/match-studio/replay/) · [Revisão do mapa](/docs/match-studio/map-review/) · [Arquivos salvos](/docs/match-studio/files/)

As **References** na parte de baixo da janela levam ao changelog, a esta documentação e às ferramentas para criar mundos e robôs. Para criar mundos com as regras de 2027, use o [World Editor](https://world.erebus.rcj.cloud/).

[Erebus 2027 · PDF](https://github.com/robocup-junior/erebus/blob/master/docs/README-2027.pdf)
