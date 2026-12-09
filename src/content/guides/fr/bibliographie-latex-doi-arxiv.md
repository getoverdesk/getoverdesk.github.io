---
lang: fr
title: "Gérer sa bibliographie LaTeX avec DOI et arXiv"
description: "Construire une bibliographie LaTeX dans un .bib avec biblatex et biber, ajouter une référence depuis un DOI ou un ID arXiv, repérer les doublons et citer."
headline: "Une bibliographie qu’on ne tape pas à la main."
lead: "Un parcours clair pour votre fichier .bib, du DOI collé à la citation qui fonctionne."
translation: latex-bibliography-doi-arxiv
query: bibliographie LaTeX DOI arXiv
updated: 2026-12-09
draft: false
---

La façon la plus sûre de gérer une bibliographie LaTeX : un seul fichier `.bib` pour tout le projet, des entrées ajoutées depuis un DOI ou un identifiant arXiv plutôt que tapées à la main, et `biblatex` avec `biber` pour construire la liste. Overdesk inclut biber et un volet Références qui va chercher la référence : collez un DOI, vous obtenez une entrée propre et un `\cite`.

## Les trois pièces

Une bibliographie LaTeX, ce sont trois éléments qui travaillent ensemble :

- **Un fichier `.bib`** avec une entrée par source (`@article`, `@book`, `@inproceedings`), chacune avec une clé.
- **Une citation** dans le texte, comme `\cite{smith2023deep}`.
- **Une commande qui imprime la liste**, ici `\printbibliography`, avec biber pour le tri et la mise en forme.

BibTeX est l’outil plus ancien et `.bib` son format de fichier. Overdesk utilise biblatex avec biber, qui lit les mêmes fichiers `.bib`.

## La mise en place

Dans le préambule :

```latex
\usepackage[backend=biber]{biblatex}
\addbibresource{references.bib}
```

et à la fin du document :

```latex
\printbibliography
```

La bibliographie ne se remplit qu’après l’enchaînement moteur, biber, moteur. Dans Overdesk, la construction gère cette suite et biber est inclus : rien à installer. Sous Linux, biber a besoin de deux bibliothèques système que certaines distributions récentes n’incluent pas. Si une bibliographie ne compile pas, Overdesk le dit et montre la commande à lancer (voir la [page de téléchargement](../telechargement)).

## Ajouter une référence depuis un DOI ou un ID arXiv

1. Ouvrez le volet Références.
2. Collez un DOI ou un identifiant arXiv.
3. Overdesk récupère la référence, lui donne une clé propre comme `smith2023deep`, l’ajoute à votre fichier `.bib` et propose d’insérer le `\cite`.

C’est l’un des rares moments où Overdesk va sur le réseau : l’identifiant que vous avez saisi est envoyé aux services DOI et arXiv pour récupérer la référence, et rien d’autre (la [page de confidentialité](../confidentialite) le détaille). Hors ligne, vous pouvez toujours ajouter une entrée à la main.

Deux détails utiles sur un long projet :

- **Les doublons sont signalés** quand la référence est déjà dans le fichier.
- **Les références jamais citées sont marquées**, avec un filtre pour ne voir qu’elles, pratique avant le dépôt.

## Citer avec la complétion

Tapez `\cite{` et Overdesk complète les clés depuis vos fichiers `.bib`. Choisir dans la liste évite l’éternelle citation indéfinie due à une lettre fausse. Si vous tombez malgré tout sur `???` dans le PDF, lisez [comprendre les erreurs LaTeX](comprendre-erreurs-latex).

## Vérifier ce qu’on a récupéré

Les métadonnées d’un DOI valent ce que l’éditeur a enregistré. Avant de déposer :

- Regardez les noms d’auteurs et les majuscules des titres (protégez les sigles avec des accolades, `{ADN}`).
- Vérifiez que les actes de conférence sont en `@inproceedings` et les articles en `@article`.
- Assurez-vous que l’année et la revue ou la conférence sont les bonnes.
- Corrigez directement le fichier `.bib` : c’est du texte brut.

## Un `.bib` par projet, ou un pour tout ?

Un dossier de projet avec son propre `references.bib` se partage et se sauvegarde le plus facilement. Si vous réutilisez les mêmes sources d’un article à l’autre, vous pouvez garder un fichier maître et en copier les entrées utiles. Dans les deux cas, le fichier fait partie du dossier du projet et voyage avec lui. Si des co-auteurs modifient le même `.bib` par la [synchro](../synchronisation), les changements arrivent dans le texte, et si vous touchez les mêmes lignes, la version de l’autre est gardée à côté de la vôtre.

## Quand quelque chose ne va pas

- **La liste est vide.** La construction doit enchaîner moteur, biber, moteur. Recompilez une fois de plus et vérifiez que `\addbibresource` désigne un fichier qui existe dans le projet.
- **Biber signale une erreur.** Souvent une entrée mal formée dans le `.bib` : une virgule oubliée, une accolade non fermée. Ouvrez le fichier, trouvez l’entrée citée dans le message et corrigez-la. Les entrées ajoutées depuis un DOI sont écrites pour vous : les erreurs viennent donc surtout des entrées saisies à la main.
- **Une clé est citée mais absente.** Soit la clé contient une faute, soit l’entrée n’a jamais été ajoutée. Collez son DOI dans le volet Références, ou écrivez l’entrée à la main.
- **Le même article apparaît deux fois sous des clés différentes.** Overdesk signale les doublons quand vous ajoutez une référence déjà présente. Gardez une clé, et cherchez dans le projet (`Ctrl Maj F`) pour remplacer l’autre partout.

## Une liste de contrôle

1. Ajoutez `biblatex` et `\addbibresource` une fois.
2. Ajoutez les références en collant un DOI ou un ID arXiv.
3. Citez avec la complétion.
4. Compilez et vérifiez qu’il ne reste aucun `???`.
5. Filtrez les entrées jamais citées et citez-les ou supprimez-les.
6. Relisez le `.bib` une fois avant le dépôt.

## À essayer

Overdesk est gratuit pour Windows, macOS et Linux. [Téléchargez Overdesk](../telechargement) et ajoutez votre première référence depuis un DOI. Pour le reste de l’éditeur, voyez [les fonctionnalités](../fonctionnalites).
