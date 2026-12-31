---
title: Novedades de la v27
description: Los cambios de Erebus v27 y de las reglas de 2027 que afectan a tu robot.
---

Erebus v27 aplica las reglas de 2027. Si usabas la versión 26, revisa cómo afectan estos cambios a tu robot.

| Tema | Hasta 2026 | Desde 2027 |
|---|---|---|
| Batería | - | Nuevo: el robot tiene una [batería](/docs/rules/#the-battery) que se descarga según la velocidad de sus motores. Si se agota, la partida termina. |
| Baldosas de contacto | - | Nuevo: [baldosas de contacto](/docs/rules/#contact-tiles) de color cian. Quedarse quieto 5 segundos sobre una reemplaza la batería. Se mapean como `k`. |
| Pantanos | El tiempo de partida corre más rápido: x5 en la primera entrada, hasta x10 | La batería se descarga más rápido. El tiempo de partida no se ve afectado. |
| Víctimas | Símbolos Φ, Ψ, Ω | [Caras smiley](/docs/rules/#smiley-victims): triste (herida), neutral (estable) y feliz (ilesa). Se siguen informando como `H`, `S`, `U`. |
| Víctimas falsas | Símbolos tridimensionales | Caras smiley tridimensionales |
| Información de la partida | La respuesta a `G` tiene 16 bytes | La respuesta a `G` tiene 20 bytes y termina con el nivel de la batería. Consulta [Información de la partida](/docs/programming/communication/#game-information). |
| Distancia para informar | Erebus v26 aceptaba informes hasta 9 cm de la marca | Media baldosa (6 cm), como dicen las reglas |
| Áreas | Cuatro áreas, el área 4 opcional | Hasta cuatro áreas: el área 1 siempre está, y los organizadores pueden omitir las áreas 2 a 4 |
| Webots | R2023b | **R2025a** |
| Python | 3.9 o posterior | 3.10 o posterior |

En [Tu primera ejecución](/docs/getting-started/) aprenderás a usar Match Studio para consultar la batería, exportar los eventos en CSV y revisar la partida en la repetición 3D.

## Actualizar tu programa {#updating-your-program}

1. Lee la respuesta a `G` como 20 bytes. Un programa que solo acepta 16 bytes ya no recibe la información de la partida.
1. Vigila el nivel de la batería y planifica tu ruta para que el robot llegue a una baldosa de contacto antes de que se agote. Consulta [Batería](/docs/programming/battery/).
1. Añade las baldosas de contacto a tu mapa, como `k`.
1. Adapta el programa para que identifique a las víctimas por su expresión facial. Sigue usando las mismas letras para informar de su estado.
1. Tanto el centro del robot como la posición que envíes deben estar a una distancia máxima de media baldosa (6 cm) de la marca.
1. Al planificar la ruta, ten en cuenta que en los pantanos la batería se agota más rápido. El reloj de la partida ya no se acelera.
1. Instala Webots R2025a y Python 3.10 o posterior, y comprueba que tu programa sigue funcionando. Consulta [Instalación](/docs/installation/).
