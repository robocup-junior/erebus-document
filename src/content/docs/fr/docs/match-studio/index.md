---
title: Match Studio
---

Match Studio s’ouvre dans le navigateur au chargement d’un monde. Sinon, dans Webots, faites un clic droit sur Main Supervisor et choisissez **Show Robot Window**.

[Configuration du robot](/docs/match-studio/robot-setup/) · [Paramètres avancés](/docs/match-studio/advanced-setup/) · [Mondes](/docs/match-studio/worlds/)

![La fenêtre de contrôle pendant un jeu, avec les événements du match](../../../docs/getting-started/control_window_running.png)

| Partie | Utilité |
|---|---|
| Monde et état | Le nom du monde, et l’état du match : Ready, Running, Paused ou Finished |
| Score | Le score actuel |
| **Robot battery** | Le niveau de la batterie du robot. En dessous de 20 %, il indique « Low battery ». Voir [Batterie](/docs/programming/battery/). |
| **Simulation remaining** | Le temps de jeu restant. **Real-world allowance** indique combien de temps réel il reste en plus du temps de jeu. Le jeu se termine quand l’un des deux est écoulé. |
| **Match events** | L’historique du match, le plus récent en premier. **Export CSV** l’enregistre dans un fichier. |

Ouvrez un seul panneau de configuration à la fois. Le bouton en haut à droite ouvre une fenêtre compacte. Si elle ne s’affiche pas, autorisez les fenêtres contextuelles.

## Commandes du match {#match-controls}

![Les commandes du match](../../../docs/getting-started/match-controls.png)

| Bouton | Utilité |
|---|---|
| **Run match** | Lance le jeu. Le robot apparaît dans le monde, et votre programme démarre. |
| **Pause** | Arrête le robot temporairement. Appuyez sur **Run match** pour continuer. |
| **Relocate** | Déclare une absence de progression : le robot revient au dernier point de contrôle atteint, et vous perdez 5 points |
| **Reset** | Réinitialise le jeu et le monde |
| **Give up** | Termine le jeu |
| **Save map** | Enregistre le résultat de la carte soumise par votre robot, et l’ouvre. Voir [Soumettre la carte](/docs/programming/map-bonus/). |

**Avant de cliquer sur Reset**

[Événements du match et export CSV](/docs/match-studio/events/) · [Rediffusion 3D](/docs/match-studio/replay/) · [Vérification de la carte](/docs/match-studio/map-review/) · [Fichiers enregistrés](/docs/match-studio/files/)

Les **References** en bas de la fenêtre mènent au journal des modifications, à cette documentation et aux outils pour créer des mondes et des robots. Pour créer des mondes avec les règles 2027, utilisez le [World Editor](https://world.erebus.rcj.cloud/).

[Erebus 2027 · PDF](https://github.com/robocup-junior/erebus/blob/master/docs/README-2027.pdf)
