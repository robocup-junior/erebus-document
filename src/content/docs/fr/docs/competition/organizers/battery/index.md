---
title: Réglages de la batterie
---

Modifiez le fichier suivant sur le serveur, puis redémarrez Main Supervisor. Voici les valeurs par défaut de la version v27.0.0. Respectez le règlement de la compétition et appliquez les mêmes réglages à tous les terrains.

`game/controllers/MainSupervisor/sensorEnergyConfig.txt`

```text
Motor_Drain_Per_Step = 0.02,
Motor_Max_Velocity = 6.28,
Battery_Per_Step = 0.00,
ChangeBatteryTime = 5
SwampMultiplier = 5
```

`ChangeBatteryTime` définit la durée d’immobilisation requise en secondes.

À 6,28 rad/s, deux roues motrices consomment 0,02 point de pourcentage de charge toutes les 16 ms, soit 1,25 point par seconde. Chaque roue motrice supplémentaire augmente la consommation. Par défaut, la consommation au repos et celle des capteurs sont nulles.

Dans les marais, la consommation des moteurs est multipliée par cinq. Pour tester le remplacement, déchargez légèrement la batterie puis immobilisez le robot sur une même case cyan pendant cinq secondes de simulation consécutives. Tout mouvement ou repositionnement relance le décompte.

<img src="/images/erebus/battery-2027.gif" alt="Remplacement de la batterie sur une case cyan" width="900" height="964" loading="lazy" decoding="async" />

[Mondes](/docs/match-studio/worlds/) · [Paramètres de la compétition](/docs/competition/organizers/)
