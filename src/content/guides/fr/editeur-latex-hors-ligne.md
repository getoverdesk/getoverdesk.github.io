---
lang: fr
title: "Éditeur LaTeX hors ligne : écrire sans connexion"
description: "Un éditeur LaTeX hors ligne a besoin d’un moteur TeX chez vous. Celui d’Overdesk est intégré : une fois les paquets téléchargés, écrire et compiler sans réseau."
headline: "Écrire en LaTeX sans connexion."
lead: "Ce qu’il faut pour travailler hors ligne, et ce qu’Overdesk fait déjà pour vous."
translation: offline-latex-editor
query: éditeur LaTeX hors ligne
updated: 2026-12-09
draft: false
---

Un éditeur LaTeX hors ligne est un éditeur dont le moteur TeX tourne sur votre ordinateur : la compilation ne dépend d’aucun serveur. Overdesk fonctionne ainsi. Le moteur est dans l’application, le projet est un dossier sur votre disque, et une fois que les paquets LaTeX de votre document ont été téléchargés une première fois, écrire et compiler ne demandent plus de réseau.

## Ce que « hors ligne » exige vraiment

Trois éléments doivent se trouver chez vous, et non chez quelqu’un d’autre :

- **L’éditeur**, pour taper sans page à charger.
- **Le moteur TeX**, car le PDF vient de la compilation de votre source. Un éditeur dans le navigateur envoie vos fichiers à un serveur pour cette étape.
- **Les paquets LaTeX** que charge votre document (`amsmath`, `biblatex`, une classe de thèse, etc.).

C’est le troisième qui fait échouer la plupart des configurations hors ligne. Un paquet manquant dans le train est un paquet que vous ne pouvez pas récupérer. La parade : s’assurer, avant de partir, que tout ce dont le document a besoin a déjà été téléchargé.

## Ce que fait Overdesk

Overdesk embarque son propre moteur, [Tectonic](https://tectonic-typesetting.github.io/en-US/), et biber pour les bibliographies. Ses auteurs le décrivent comme autonome : il télécharge les fichiers de support quand un document les demande, puis continue. Dans Overdesk, cela donne :

1. À la première compilation d’un document, les paquets nécessaires sont téléchargés une fois.
2. Ils sont conservés sur votre ordinateur.
3. Toutes les compilations suivantes marchent sans connexion.

Le seul moment où le réseau est utile est donc la première compilation d’un nouveau type de document. La [page de téléchargement](../telechargement) le dit aussi, et la [page de confidentialité](../confidentialite) liste tous les autres usages du réseau (la recherche d’un DOI ou d’un identifiant arXiv, la vérification des mises à jour, et GitHub si vous avez activé la synchro).

## Une routine avant de partir

Inutile de comprendre le mécanisme pour en profiter. Une fois par type de document :

1. Ouvrez le projet tant que vous êtes connecté.
2. Compilez-le une fois en entier. Si vous avez une bibliographie, vérifiez que les références se construisent.
3. Si vous comptez utiliser un paquet nouveau (une autre classe, une bibliothèque TikZ), mettez-le dans un fichier d’essai et compilez maintenant.
4. Déconnectez-vous. Écrivez et compilez autant que vous voulez.

Si vous partez d’un des [six modèles](../fonctionnalites), compilez-le une fois en ligne pour la même raison : cette première compilation télécharge les paquets.

## Ce qui marche, et ce qui attend

Sans connexion :

- l’édition, l’aperçu PDF qui se recompile quand vous marquez une pause, et SyncTeX dans les deux sens ;
- la correction orthographique, car les dictionnaires français et anglais sont sur votre ordinateur ;
- la recherche dans le projet, la complétion des `\cite` depuis vos fichiers `.bib`, et l’explication des erreurs LaTeX.

Ce qui attend le retour du réseau :

- l’ajout d’une référence depuis un DOI ou un identifiant arXiv, car Overdesk doit aller la chercher. Vous pouvez toujours saisir une entrée à la main dans le `.bib` ;
- la synchro GitHub, si vous l’utilisez. Les versions faites hors ligne sont comptées dans la barre d’état et envoyées au retour du réseau, projet ouvert ou non. Voir [la synchro](../synchronisation) ;
- la vérification des mises à jour.

## Hors ligne et vos fichiers

Un projet étant un dossier ordinaire, vos fichiers ne dépendent pas de la connexion de l’application, ni même de son lancement. Copiez le dossier sur une clé USB, sauvegardez-le avec l’outil de votre choix, ouvrez-le dans un autre éditeur. Overdesk n’a ni système de comptes ni serveur : il n’y a rien à ouvrir en ligne.

## Questions fréquentes

**Overdesk marche-t-il hors ligne dès le premier lancement ?** L’application, oui. C’est la première compilation d’un document qui demande le réseau, pour récupérer les paquets.

**Faut-il installer TeX Live ou MiKTeX ?** Non, le moteur est intégré. Pour comparer les approches, voyez [installer LaTeX sans TeX Live ni MiKTeX](installer-latex-sans-tex-live).

**Quelque chose est-il envoyé quand je suis hors ligne ?** Non. Overdesk n’a ni télémétrie ni statistiques.

## À essayer

Overdesk est gratuit pour Windows, macOS et Linux, sans compte. [Téléchargez Overdesk](../telechargement), compilez votre document une fois en ligne, puis emportez-le où vous voulez.
