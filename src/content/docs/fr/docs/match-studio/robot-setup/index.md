---
title: Configuration du robot
---

Appuyez sur **Robot setup** pour charger votre programme et votre robot.

![Le panneau Robot setup, avec un programme et un robot chargés](../../../../docs/getting-started/robot-setup.png)

| Partie | Utilité |
|---|---|
| **Controller** | **Load file** charge le programme de votre robot. Les fichiers Python sont chargés tels quels. Les programmes C et C++ doivent d’abord être compilés. |
| **Robot JSON** | **Load file** charge votre robot, le fichier `.json` créé avec le [Robot Customizer](/docs/robot/customizer/) |
| **Keep files after Reset** | Garde votre programme et votre robot chargés quand le jeu est réinitialisé. Activé par défaut. |
| **Reload before Run** | Recharge votre programme depuis **Original controller file** à chaque lancement de match, pour utiliser vos dernières modifications. Indiquez le chemin du fichier sur l’ordinateur qui exécute Webots. |
| **Remote mode** | Permet à un programme exécuté en dehors de Webots de piloter le robot. Voir [Contrôleur à distance](/docs/competition/remote-controller/). **Keep on Reset** le garde activé quand le jeu est réinitialisé. |
| **Docker project path** | Dossier contenant un `Dockerfile`, pour exécuter votre contrôleur dans un conteneur avec **Run Docker**. Voir le dépôt [erebus-dockerfiles](https://github.com/robocup-junior/erebus-dockerfiles). C’est facultatif. |

**Par défaut** · Keep files after Reset (Oui) · Reload before Run (Non) · Remote mode → Keep on Reset (Non)

| Keep files after Reset | Reload before Run | Match suivant |
| --- | --- | --- |
| Non | Non | Rechargez les deux fichiers. |
| Oui | Non | Les deux copies sont réutilisées. Les modifications des originaux sont ignorées. |
| Non | Oui | Le contrôleur est rechargé depuis le disque. Sélectionnez à nouveau le fichier JSON du robot. |
| Oui | Oui | Les deux copies sont conservées et le contrôleur est actualisé depuis le disque. |

Dans **Original controller file**, indiquez le chemin sur l’ordinateur qui exécute Webots. Les chemins relatifs partent du dossier du projet Erebus. La sélection dans le navigateur ne transfère qu’une copie.

Le rechargement ne s’effectue qu’au début d’un nouveau match local. Il est ignoré après une pause et en **Remote mode**. Si un fichier manque, vérifiez le chemin dans **Robot setup**. Consultez la console de Webots pour les erreurs du programme.

**Controller** · `.py` · `.exe` · `.class` · `.jar` · `.bsg` · `.m` · exécutable compilé sans extension

<img src="/images/erebus/setup-walkthrough.gif" alt="Configuration du robot, rechargement du contrôleur et recherche d’un monde" width="900" height="964" loading="lazy" decoding="async" />

[Paramètres avancés](/docs/match-studio/advanced-setup/) · [Mondes](/docs/match-studio/worlds/)
