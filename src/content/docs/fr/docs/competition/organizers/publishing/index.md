---
title: Enregistrement et publication
---

Activez **HTML replay recording** avant le match. Ouvrez ensuite la rediffusion et vérifiez le score final et les événements. Avant publication, vérifiez les autorisations de diffusion accordées par l’organisation.

[Événements du match et export CSV](/docs/match-studio/events/) · [Vérification de la carte](/docs/match-studio/map-review/) · [Fichiers enregistrés](/docs/match-studio/files/)

Transférez tout le dossier `recording/` sur un serveur web. Adaptez l’URL de l’exemple à votre match. La page des résultats peut lire `match-result.json` pour afficher le score.

```html
<iframe src="/matches/example/recording/replay.html"
        title="Erebus 3D" loading="lazy" allowfullscreen
        style="width:100%;height:720px;border:0"></iframe>
```

Ouvrez la page publiée dans un navigateur disposant de WebGL et d’une connexion Internet. Testez la lecture et le déplacement dans la vidéo avec les mêmes droits d’accès que le public.

[Rediffusion 3D](/docs/match-studio/replay/) · [Paramètres de la compétition](/docs/competition/organizers/)
