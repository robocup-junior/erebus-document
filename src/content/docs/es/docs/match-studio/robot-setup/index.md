---
title: Configuración del robot
---

Pulsa **Robot setup** para cargar tu programa y tu robot.

![El panel Robot setup, con un programa y un robot cargados](../../../../docs/getting-started/robot-setup.png)

| Parte | Uso |
|---|---|
| **Controller** | **Load file** carga el programa de tu robot. Los archivos de Python se cargan tal cual. Los programas en C y C++ deben compilarse primero. |
| **Robot JSON** | **Load file** carga tu robot, el archivo `.json` hecho con el [Robot Customizer](/docs/robot/customizer/) |
| **Keep files after Reset** | Mantiene tu programa y tu robot cargados cuando se reinicia la partida. Activado por defecto. |
| **Reload before Run** | Vuelve a cargar tu programa desde **Original controller file** cada vez que ejecutas una partida, para usar tus últimos cambios. Escribe la ruta del archivo en el ordenador que ejecuta Webots. |
| **Remote mode** | Permite que un programa que se ejecuta fuera de Webots controle el robot. Consulta [Controlador remoto](/docs/competition/remote-controller/). **Keep on Reset** lo mantiene activado al reiniciar la partida. |
| **Docker project path** | Carpeta con un `Dockerfile`, para ejecutar tu controlador en un contenedor con **Run Docker**. Consulta el repositorio [erebus-dockerfiles](https://github.com/robocup-junior/erebus-dockerfiles). Es opcional. |

**Por defecto** · Keep files after Reset (Sí) · Reload before Run (No) · Remote mode → Keep on Reset (No)

| Keep files after Reset | Reload before Run | Siguiente partida |
| --- | --- | --- |
| No | No | Vuelve a cargar ambos archivos. |
| Sí | No | Se reutilizan ambas copias y se ignoran los cambios en los originales. |
| No | Sí | El controlador se vuelve a cargar desde el disco. Selecciona de nuevo el JSON del robot. |
| Sí | Sí | Se conservan ambas copias y se actualiza el controlador desde el disco. |

En **Original controller file**, indica la ruta en el equipo que ejecuta Webots. Las rutas relativas parten de la carpeta del proyecto Erebus. Al seleccionar un archivo en el navegador solo se sube una copia.

El controlador solo se vuelve a cargar al iniciar una nueva partida local. Este paso se omite al reanudar la partida y en **Remote mode**. Si falta un archivo, revisa la ruta en **Robot setup**. Consulta los errores del programa en la consola de Webots.

**Controller** · `.py` · `.exe` · `.class` · `.jar` · `.bsg` · `.m` · ejecutable compilado sin extensión

<img src="/images/erebus/setup-walkthrough.gif" alt="Configuración del robot, recarga del controlador y búsqueda de mundos" width="900" height="964" loading="lazy" decoding="async" />

[Configuración avanzada](/docs/match-studio/advanced-setup/) · [Mundos](/docs/match-studio/worlds/)
