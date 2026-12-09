---
lang: fr
title: "Alternative à Overleaf sur ordinateur : comparaison honnête"
description: "Une alternative à Overleaf sur votre ordinateur ? Comparaison loyale avec Overdesk : travail hors ligne, fichiers, collaboration, et ce qu’Overleaf fait mieux."
headline: "Une alternative à Overleaf qui tourne chez vous."
lead: "Ce qui change quand LaTeX vit sur votre disque plutôt que dans un navigateur, et ce que l’on y perd."
translation: overleaf-alternative-desktop
query: alternative à Overleaf sur ordinateur
updated: 2026-12-09
draft: false
---

Si vous cherchez une alternative à Overleaf sur ordinateur, Overdesk est un éditeur LaTeX gratuit pour Windows, macOS et Linux, avec le moteur TeX intégré. Il marche hors ligne, garde chaque projet dans un simple dossier de votre disque et collabore par votre propre compte GitHub plutôt que par ses serveurs. Ce n’est pas une copie d’Overleaf, et pour certains usages Overleaf reste le meilleur choix. Voici la comparaison, sans argumentaire.

## La différence de fond

Overleaf est un site : vous écrivez dans le navigateur, les projets sont stockés sur les serveurs d’Overleaf et la compilation s’y fait. Overdesk est un programme que vous installez : vous écrivez sur votre ordinateur, les projets sont des dossiers et la compilation se fait chez vous avec un moteur intégré ([Tectonic](https://tectonic-typesetting.github.io/en-US/)).

Tout le reste découle de ce choix.

## Là où Overdesk convient mieux

- **Hors ligne.** Une fois les paquets d’un document téléchargés par la première compilation, écrire et compiler ne demandent aucune connexion. Voir [le guide du hors ligne](editeur-latex-hors-ligne).
- **Vos fichiers sont des fichiers.** Un projet est un dossier de fichiers `.tex`, `.bib` et d’images. Ouvrez-le dans un autre éditeur, sauvegardez-le avec n’importe quel outil, utilisez `git` dessus. Quand un autre programme modifie un fichier ouvert, le changement est fusionné dans le texte ; si les deux côtés ont changé les mêmes lignes, votre texte reste et l’autre version est gardée à côté.
- **Aucune limite de compilation fixée par un serveur.** C’est votre ordinateur qui travaille : une longue thèse compile à la vitesse de votre machine.
- **Confidentialité.** Pas de compte, pas de télémétrie, pas de statistiques. La [page de confidentialité](../confidentialite) liste chaque requête réseau.
- **Coût.** Gratuit, sans formule payante à choisir.

## Là où Overleaf convient mieux

Être loyal, c’est le dire clairement. En décembre 2026, la page des formules d’Overleaf indique ceci :

- **Rien à installer.** Sur un ordinateur qui n’est pas le vôtre, ou si vous devez commencer tout de suite, un navigateur suffit. Overdesk demande une installation.
- **Édition en temps réel.** Overleaf est pensé pour plusieurs personnes dans le même document au même moment. La collaboration d’Overdesk passe par des versions via GitHub : les changements des autres arrivent environ toutes les trente secondes, sans fenêtre de fusion, mais ce n’est pas un curseur partagé.
- **Outils de relecture.** Le suivi des modifications figure parmi les fonctions des formules payantes sur la page d’Overleaf. Overdesk n’a pas encore d’outils de relecture ni de commentaires.
- **Une communauté et une galerie de modèles anciennes.** Overleaf a une galerie de modèles bien établie et de nombreux utilisateurs. Overdesk propose six modèles intégrés et pas encore de galerie.
- **Infrastructure hébergée.** Overleaf s’occupe du stockage et de la disponibilité. Avec Overdesk, vos fichiers sont sur votre disque : les sauvegardes sont votre affaire (ou celle de GitHub, si vous activez la synchro).

D’après la page des formules d’Overleaf, l’offre gratuite autorise un collaborateur par projet, davantage dans les offres payantes, et range la synchro Git, GitHub et Dropbox parmi les fonctions payantes. Ces détails évoluent : consultez [overleaf.com](https://www.overleaf.com/user/subscription/plans) pour les conditions actuelles.

## Pour choisir

Choisissez Overdesk si vous écrivez surtout seul ou avec un ou deux co-auteurs, si votre connexion est capricieuse, si vous voulez vos fichiers sur votre disque et ne pas dépendre d’un abonnement.

Choisissez Overleaf si votre groupe a l’habitude d’éditer le même document en même temps, s’appuie sur les outils de relecture, ou ne peut pas installer de logiciel.

Vous pouvez aussi utiliser les deux : un projet est un dossier, et Overdesk importe n’importe quel `.zip` ou dossier depuis le tableau de bord. Il n’existe pas d’importateur propre à Overleaf ni de lien direct entre les deux outils : c’est une importation manuelle d’une archive que vous avez téléchargée.

## À quoi ressemble le passage

1. [Téléchargez Overdesk](../telechargement) et installez-le. Aucune distribution TeX à installer d’abord.
2. Téléchargez votre projet en `.zip` depuis Overleaf et importez-le depuis le tableau de bord.
3. Compilez une fois en ligne, pour récupérer les paquets.
4. Si vous collaborez, connectez GitHub dans Réglages › Projets et synchro, mettez le projet sur GitHub et invitez vos co-auteurs par leur nom d’utilisateur. Ils ont besoin d’Overdesk et d’un compte GitHub gratuit. Voir [la synchro](../synchronisation).

Essayez d’abord avec un petit projet. Si quelque chose compile autrement, le panneau des problèmes explique le message, et le journal brut est à un clic.

## Questions

**Faut-il GitHub pour utiliser Overdesk ?** Non. GitHub ne sert qu’à la synchro et au travail à plusieurs.

**Mon co-auteur peut-il rester sur Overleaf ?** Pas par un lien direct. Vous échangeriez des fichiers ou useriez d’un dépôt partagé à la main.

## À essayer sur un projet

C’est gratuit et sans compte. [Téléchargez Overdesk](../telechargement) et voyez ce que cela donne sur votre prochain chapitre.
