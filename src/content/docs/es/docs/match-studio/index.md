---
title: Match Studio
---

Al cargar un mundo, Match Studio se abre en el navegador. Si no se abre, haz clic con el botón derecho en Main Supervisor en Webots y selecciona **Show Robot Window**.

[Configuración del robot](/docs/match-studio/robot-setup/) · [Configuración avanzada](/docs/match-studio/advanced-setup/) · [Mundos](/docs/match-studio/worlds/)

![La ventana de control durante una partida, con los eventos de la partida](../../../docs/getting-started/control_window_running.png)

| Parte | Uso |
|---|---|
| Mundo y estado | El nombre del mundo y el estado de la partida: Ready, Running, Paused o Finished |
| Puntuación | La puntuación actual |
| **Robot battery** | El nivel de batería del robot. Por debajo del 20 % muestra "Low battery". Consulta [Batería](/docs/programming/battery/). |
| **Simulation remaining** | El tiempo de partida que queda. **Real-world allowance** muestra cuánto tiempo real queda de más respecto al tiempo de partida. La partida termina cuando cualquiera de los dos se agota. |
| **Match events** | El historial de la partida, lo más reciente primero. **Export CSV** lo guarda en un archivo. |

Abre un solo panel de configuración a la vez. El botón de arriba a la derecha abre una ventana compacta. Si no aparece, permite las ventanas emergentes.

## Controles de la partida {#match-controls}

![Los controles de la partida](../../../docs/getting-started/match-controls.png)

| Botón | Uso |
|---|---|
| **Run match** | Inicia la partida. El robot aparece en el mundo y tu programa empieza. |
| **Pause** | Detiene el robot temporalmente. Pulsa **Run match** para continuar. |
| **Relocate** | Declara una falta de progreso: el robot vuelve al último punto de control alcanzado y pierdes 5 puntos |
| **Reset** | Reinicia la partida y el mundo |
| **Give up** | Termina la partida |
| **Save map** | Guarda el resultado del mapa que envió tu robot y lo abre. Consulta [Enviar el mapa](/docs/programming/map-bonus/). |

**Antes de pulsar Reset**

[Eventos de la partida y exportación a CSV](/docs/match-studio/events/) · [Repetición en 3D](/docs/match-studio/replay/) · [Revisión del mapa](/docs/match-studio/map-review/) · [Archivos guardados](/docs/match-studio/files/)

Las **References** de la parte inferior de la ventana llevan al registro de cambios, a esta documentación y a las herramientas para crear mundos y robots. Para crear mundos con las reglas de 2027, usa el [World Editor](https://world.erebus.rcj.cloud/).

[Erebus 2027 · PDF](https://github.com/robocup-junior/erebus/blob/master/docs/README-2027.pdf)
