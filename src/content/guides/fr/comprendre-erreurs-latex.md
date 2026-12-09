---
lang: fr
title: "Comprendre les erreurs LaTeX et les corriger"
description: "Comment lire les erreurs LaTeX comme Undefined control sequence ou Missing $ inserted, trouver la vraie ligne et corriger, avec l’aide en clair d’Overdesk."
headline: "Lire les erreurs LaTeX sans migraine."
lead: "Trouver la ligne fautive, comprendre les messages courants, et ce qu’Overdesk explique pour vous."
translation: understand-latex-errors
query: erreur LaTeX ne compile pas
updated: 2026-12-09
draft: false
---

Pour comprendre une erreur LaTeX, repérez la première erreur du journal, lisez le numéro de ligne que donne TeX, puis regardez cette ligne et la précédente. La plupart des messages viennent d’un petit nombre de causes : une commande mal écrite, une accolade manquante, un symbole mathématique hors d’une formule ou un paquet absent. Overdesk traduit les plus courants en clair et montre la ligne : vous lisez rarement le journal brut.

## Lire le journal dans le bon ordre

Quand la compilation échoue, le journal est long et surtout bruyant. Quelques règles font gagner du temps :

1. **Regardez la première erreur, pas la dernière.** Une faute au début peut en provoquer une douzaine ensuite. Corrigez la première, recompilez : beaucoup d’autres disparaissent.
2. **Les erreurs commencent par `!`.** La ligne suivante dit ce qui ne va pas, et une ligne qui commence par `l.` suivie d’un nombre donne la ligne où TeX l’a remarqué.
3. **La vraie faute est souvent juste avant.** TeX signale l’endroit où il s’en aperçoit, parfois une ou deux lignes après la cause, par exemple à la fin d’un paragraphe qui contient une accolade jamais fermée.
4. **Un avertissement n’est pas une erreur.** Le PDF peut se construire quand même. Traitez-les une fois les erreurs réglées.

Dans Overdesk, les problèmes s’affichent dans un panneau avec la ligne, et en marques dans la gouttière et la barre de défilement, ce qui aide dans un long fichier. Le journal brut reste à un clic, cherchable et facile à copier quand il faut demander de l’aide.

## Les messages que vous croiserez

### Undefined control sequence

Une commande que TeX ne connaît pas. Le plus souvent une faute de frappe (`\beign` pour `\begin`, `\apha` pour `\alpha`), ou une commande d’un paquet que vous n’avez pas chargé. Vérifiez l’orthographe, puis que le paquet est dans le préambule. Quand la correction est une commande mal écrite, Overdesk propose un Remplacer en un clic.

### Missing $ inserted

TeX a rencontré un symbole réservé aux maths hors d’une formule : un `_` ou un `^` dans du texte, ou une commande comme `\alpha` hors de `$...$`. Overdesk l’affiche comme « Symbole mathématique hors d’une formule », avec la ligne et quoi changer. Mettez l’expression en mode math (`$x_1$`) ou protégez le caractère (`\_`).

### File `quelquechose.sty' not found

Un paquet manque. Dans Overdesk, le moteur récupère les paquets à la première compilation : ce message apparaît surtout hors ligne, sur un document jamais compilé. Connectez-vous une fois, compilez, et le paquet est gardé. Voir [écrire en LaTeX hors ligne](editeur-latex-hors-ligne).

### Runaway argument ou File ended while scanning

Une accolade ou un environnement a été ouvert sans être fermé. Comptez vos `{` et `}`, et vérifiez que chaque `\begin{...}` a son `\end{...}`. Regardez la fin du paragraphe qui précède la ligne signalée.

### Environment ... undefined, ou `\begin{...}` ended by `\end{...}`

Le nom d’un environnement est mal écrit, ou un `\begin` et un `\end` ne correspondent pas. Comparez les deux noms lettre à lettre.

### Citation undefined et `???` dans le PDF

La bibliographie n’a pas encore été construite, ou la clé ne correspond à aucune entrée de votre `.bib`. Vérifiez l’orthographe de la clé et recompilez. Overdesk complète les `\cite` depuis vos fichiers `.bib`, ce qui évite la plupart des écarts, et construit la liste avec biblatex et biber.

### Overfull `\hbox`

Un simple avertissement : une ligne dépasse la largeur du texte. Souvent une longue adresse ou un mot insécable. Ignorez-le sauf si le texte déborde dans la marge.

## Une méthode pour les cas difficiles

- **Couper en deux.** Mettez en commentaire la moitié du document (ou `\iffalse ... \fi`) et recompilez. Si l’erreur disparaît, elle était dans cette moitié.
- **Réduire.** Copiez le problème dans un petit fichier neuf avec le même préambule. S’il échoue là aussi, vous voyez ce qui compte.
- **Recompiler depuis zéro.** Dans le menu Compiler, la recompilation depuis zéro nettoie les fichiers de construction périmés. Certaines erreurs n’existent que parce qu’un fichier auxiliaire est obsolète.
- **Regarder votre dernier changement.** Si cela compilait il y a cinq minutes, la cause est dans ce que vous avez modifié depuis.

## Quand il faut demander de l’aide

Copiez le journal brut depuis le panneau Problèmes et les quelques lignes autour de l’erreur. Si vous écrivez au [support](../faq), dites quel système vous utilisez et joignez le journal. Sur les forums, un exemple minimal qui reproduit l’erreur obtient les réponses les plus rapides.

## Éviter une partie des erreurs

- Utilisez la barre d’outils et la complétion pour `\ref`, `\cite` et `\begin`, pour ne pas taper les noms à la main.
- Compilez souvent. Le PDF se recompile quand vous marquez une pause : une faute se repère quand elle ne tient encore que sur une ligne.
- Activez la correction orthographique : elle laisse les commandes et les maths tranquilles, et ne souligne que votre prose.

## À essayer

Overdesk est gratuit pour Windows, macOS et Linux, et les explications marchent sans connexion. [Téléchargez Overdesk](../telechargement) et regardez le panneau Problèmes sur un de vos documents.
