---
lang: fr
title: "Écrire sa thèse en LaTeX sur son ordinateur"
description: "Écrire sa thèse en LaTeX sur son ordinateur : structurer le projet, un fichier par chapitre, gérer la bibliographie et garder des versions fiables."
headline: "Écrire sa thèse en LaTeX, chez soi."
lead: "Une façon concrète d’organiser un manuscrit, et ce qu’Overdesk prend en charge."
translation: write-thesis-in-latex
query: écrire sa thèse en LaTeX
updated: 2026-12-09
draft: false
---

Pour écrire sa thèse en LaTeX sur son ordinateur, il faut trois choses : un dossier de projet avec un fichier par chapitre, un moteur TeX qui produit le PDF en local, et l’habitude de garder des versions auxquelles revenir. Overdesk fournit le moteur et les versions ; la structure ci-dessous garde un long manuscrit maniable.

## Partir d’un modèle qui compile

Regardez d’abord si votre université fournit une classe de thèse. Si oui, utilisez-la : marges, page de titre et interligne sont alors réglés pour vous. Sinon, commencez simple.

La fenêtre Nouveau projet d’Overdesk propose six modèles, en français et en anglais : Vide, Article, Rapport ou mémoire, Présentation (Beamer), CV et Lettre. Choisissez Rapport ou mémoire, indiquez l’auteur, la langue du document, le format du papier et la taille du texte, et vous obtenez un projet qui compile dès le premier jour. La langue du document choisit le texte du modèle et l’option de `babel`, et un projet garde sa langue une fois créé. La galerie de modèles propose aussi un modèle de thèse.

## Découper le manuscrit en fichiers

Un seul `.tex` de 200 pages est pénible à parcourir, à chercher et à partager. Gardez un fichier principal qui se contente d’assembler :

```latex
\documentclass[12pt]{report}
\usepackage[T1]{fontenc}
\usepackage[french]{babel}
\usepackage{amsmath, amsthm}
\usepackage[backend=biber]{biblatex}
\addbibresource{references.bib}

\begin{document}
\include{chapitres/introduction}
\include{chapitres/methodes}
\include{chapitres/resultats}
\include{chapitres/conclusion}
\printbibliography
\end{document}
```

Chaque chapitre va dans `chapitres/`, les figures dans `figures/`, les données dans `donnees/`. Dans Overdesk, `Ctrl P` ouvre n’importe quel fichier du projet par son nom, et `Ctrl Maj F` cherche dans tous, avec expressions régulières et remplacement au besoin.

## Compiler en écrivant

Le PDF se recompile quand vous marquez une pause : vous voyez la page où votre phrase est tombée. Deux habitudes aident sur un long document :

- **SyncTeX.** Double-cliquez dans le PDF pour atteindre la ligne du code. `Ctrl`-clic dans le code (ou `Ctrl Alt J`) pour voir l’endroit surligné dans le PDF. Quand votre directeur écrit « p. 87, deuxième paragraphe », vous y êtes en quelques secondes.
- **Lire le panneau des problèmes.** Overdesk explique les messages TeX courants en clair, montre la ligne et propose une correction en un clic quand elle est sûre. Notre guide pour [comprendre les erreurs LaTeX](comprendre-erreurs-latex) passe en revue les plus fréquentes.

## Une seule base de références

Une thèse cite des centaines de sources. Gardez un seul fichier `.bib` et laissez l’outil construire la liste. Overdesk utilise biblatex avec biber. Dans le volet Références, collez un DOI ou un identifiant arXiv : Overdesk récupère la référence, lui donne une clé propre comme `smith2023deep`, l’ajoute à votre `.bib` et propose d’insérer le `\cite`. Les références jamais citées sont marquées, ce qui aide au rangement final. La suite dans [gérer sa bibliographie avec un DOI ou arXiv](bibliographie-latex-doi-arxiv).

## Protéger le travail

Une thèse, ce sont des mois de texte. Deux protections comptent plus que n’importe quel réglage de mise en page.

**C’est un dossier.** Un projet Overdesk est un dossier ordinaire avec vos fichiers `.tex`, `.bib` et vos images. N’importe quel outil de sauvegarde convient : disque externe, stockage de l’université, client de synchro que vous utilisez déjà.

**Les versions.** Si vous connectez un compte GitHub, chaque projet peut vivre dans son propre dépôt privé, et les versions se font toutes seules : après deux minutes sans frappe, après une compilation réussie (au plus une toutes les cinq minutes), à la fermeture du projet, ou quand vous choisissez Enregistrer une version avec `Ctrl Alt S`. Vous pouvez nommer l’état que vous envoyez, par exemple « Remarques du directeur ». La synchro est facultative et reste désactivée tant que vous ne l’activez pas. Les étapes sont dans [sauvegarder un projet LaTeX avec GitHub](sauvegarder-projet-latex-github).

## Travailler avec son directeur

Overdesk n’a pas encore d’outils de relecture ni de commentaires. Ce qui marche aujourd’hui : exporter le PDF ou, avec la synchro, publier une version du PDF avec un lien que seuls vous et vos co-auteurs pouvez ouvrir, sauf si vous cochez explicitement la case de consentement pour un lien public. Les commentaires des directeurs qui travaillent sous Word ou avec des annotations PDF reviennent toujours en dehors d’Overdesk.

## Avant le dépôt

- Recompilez depuis zéro une fois (menu Compiler) pour vous assurer que rien ne dépend de fichiers de construction périmés.
- Regardez les avertissements ignorés depuis des mois dans le panneau des problèmes.
- Enregistrez une version nommée de l’état exact que vous déposez.
- Exportez le PDF et gardez une copie du dossier entier.

## Pour continuer

Overdesk est gratuit, sans compte ni installation TeX séparée. [Téléchargez Overdesk](../telechargement) et ouvrez-y votre prochain chapitre, ou lisez d’abord [ce qu’il fait](../fonctionnalites).
