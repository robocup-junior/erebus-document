---
title: Vérification de la carte
---

Appuyez sur **Save map** dans la fenêtre de contrôle pour voir comment votre carte a été notée. Erebus enregistre le résultat dans le dossier `map` du match, dans `match-results`, et l’ouvre dans votre navigateur. Avec **Automatic map result** dans **Advanced setup**, il s’ouvre dès que la carte est évaluée.

Enregistrez la carte **avant de cliquer sur Reset**. Pour la revoir, ouvrez `map/map-review.html` dans le dossier du match. Conservez le dossier `map` à part lorsque vous partagez la rediffusion. Le fichier ZIP contient uniquement la rediffusion.

Après l’évaluation, vous pouvez enregistrer la carte acceptée même si le robot a été retiré. Les sauvegardes successives utilisent le même dossier. Une carte refusée ne remplace pas la carte acceptée.

![L’examen de la carte de l’exemple : toutes les cellules sont correctes](../../../../docs/programming/map-bonus/map-review.png)

Les cellules incorrectes sont marquées en rouge.

Sélectionnez une cellule pour comparer la valeur envoyée à la valeur attendue aux coordonnées d’origine. Vous pouvez tourner la carte par pas de 90°, zoomer, déplacer la vue ou afficher toute la carte. Seules les marges extérieures vides sur les deux cartes sont rognées. Les cellules exclues de la comparaison sont signalées à part.

**Save matrix** enregistre la carte envoyée par votre robot, et **Save PNG** enregistre l’image.

<img src="/images/erebus/map-review.gif" alt="Repérage d’une case cyan manquante, rotation et zoom sur la carte" width="900" height="830" loading="lazy" decoding="async" />

[Fichiers enregistrés](/docs/match-studio/files/) · [Rediffusion 3D](/docs/match-studio/replay/)
