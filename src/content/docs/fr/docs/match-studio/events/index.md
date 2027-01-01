---
title: Événements du match et export CSV
---

Pendant le jeu, les événements du match s’affichent en bas de la fenêtre. Ils vous disent exactement pourquoi vous avez gagné ou perdu des points : c’est le meilleur outil pour vérifier votre programme.

![La fenêtre de contrôle pendant un jeu, avec les événements du match](../../../../docs/getting-started/control_window_running.png)

**Avant de cliquer sur Reset**

Avant de cliquer sur **Reset**, utilisez **Export CSV** pour enregistrer les événements dans l’ordre chronologique. Les horodatages indiquent le temps écoulé depuis le début du match. **Reset** efface la liste. En fin de match, Erebus écrit aussi un journal dans `game/logs`.

Le panneau affiche d’abord l’événement le plus récent. Le CSV encodé en UTF-8 commence par le plus ancien. Utilisez `Timestamp` pour retrouver cet instant dans la rediffusion et `Event` pour vérifier la variation du score.

![Score et temps écoulé dans Webots](../../../../docs/getting-started/webots-hud.png)

Le HUD affiche les trois derniers événements. Vous pouvez le masquer sans interrompre l’enregistrement. En compétition, laissez **Disable automatic LoP** désactivé.

[Rediffusion 3D](/docs/match-studio/replay/) · [Fichiers enregistrés](/docs/match-studio/files/)
