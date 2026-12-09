---
lang: fr
title: "Installer LaTeX sans TeX Live ni MiKTeX"
description: "On peut utiliser LaTeX sans installer TeX Live ni MiKTeX. Overdesk embarque un moteur TeX et biber, et télécharge les paquets quand un document en a besoin."
headline: "Installer LaTeX sans distribution TeX."
lead: "Obtenir un LaTeX qui marche en quelques minutes, et ce qu’il advient des paquets manquants."
translation: install-latex-without-tex-live
query: installer LaTeX sans TeX Live
updated: 2026-12-09
draft: false
---

On peut utiliser LaTeX sans installer TeX Live ni MiKTeX en prenant un éditeur qui porte son propre moteur. C’est le cas d’Overdesk : installez l’application, ouvrez un projet, et la première compilation récupère les paquets dont le document a besoin. Aucune distribution à choisir, à mettre à jour ou à réparer.

## Pourquoi on cherche cela

Une distribution TeX classique est volumineuse et s’installe à plusieurs endroits du système. Les raisons courantes de l’éviter :

- le poids du téléchargement, l’espace disque et la durée d’installation ;
- les droits d’administrateur qui manquent sur une machine de travail ou d’université ;
- l’erreur que tout le monde rencontre un jour, `! LaTeX Error: File 'quelquechose.sty' not found`, et la quête du paquet qui la fournit ;
- l’obligation que l’éditeur et la distribution se retrouvent l’un l’autre.

Rien de tout cela n’est un défaut de TeX Live ou de MiKTeX, qui sont excellents et le bon choix pour beaucoup de monde. Si vous en utilisez une avec satisfaction, inutile de changer.

## Comment Overdesk s’en passe

Overdesk embarque [Tectonic](https://tectonic-typesetting.github.io/en-US/), un moteur TeX autonome fondé sur XeTeX, et biber pour les bibliographies. Tectonic télécharge les fichiers de support qu’un document demande au lieu d’exiger une installation complète au départ.

Concrètement :

1. Installez Overdesk (Windows, macOS ou Linux, voir la [page de téléchargement](../telechargement)).
2. Au premier lancement, un court écran Premiers pas demande votre nom, le dossier des projets et le thème, vérifie le moteur LaTeX et propose un projet d’exemple.
3. Créez un projet ou ouvrez l’exemple, puis compilez. La première fois qu’un document a besoin d’un paquet, Overdesk le télécharge une fois et le garde.
4. Ensuite, ce document compile sans connexion.

Vous ne lancez jamais de gestionnaire de paquets et ne voyez jamais un « fichier introuvable » pour un paquet qui existe. Le prix : la toute première compilation d’un nouveau type de document demande le réseau. Voir [écrire en LaTeX hors ligne](editeur-latex-hors-ligne).

## Les installateurs par système

- **Windows :** un installateur 64 bits, ou un `.msi` pour les installations gérées.
- **macOS :** une seule application universelle, Intel et Apple silicon.
- **Linux :** une AppImage, un `.deb` pour Debian et Ubuntu, et un `.rpm` pour Fedora.

Sous Linux, une réserve : biber a besoin de deux bibliothèques système que certaines distributions récentes n’incluent pas. Si une bibliographie ne compile pas, Overdesk le dit et montre la commande à lancer.

## Perd-on quelque chose ?

Soyons réalistes sur les compromis :

- Overdesk compile avec Tectonic, fondé sur XeTeX. Un document qui dépend d’un autre moteur, ou d’un outil extérieur au moteur, peut demander des retouches. Essayez votre projet et lisez le panneau des problèmes s’il proteste.
- Votre document a toujours besoin de ses paquets. Ils viennent de l’archive de paquets du moteur : un paquet qui n’y figure pas ne peut pas être récupéré.
- Un projet est un dossier ordinaire : vous pouvez l’ouvrir à tout moment dans un autre éditeur avec une installation TeX complète. Rien n’est verrouillé.

## Si vous avez déjà une distribution

Gardez-la. Overdesk ne l’utilise pas et n’y touche pas. Vos fichiers `.tex` sont les mêmes dans les deux cas, ce qui permet de tester si un projet se construit dans Overdesk avant de rien changer d’autre.

## Une première séance, du début à la fin

Voici à quoi cela ressemble :

1. Installez l’application et laissez l’écran Premiers pas aller au bout. Il dure une minute et vérifie que le moteur marche.
2. Ouvrez le projet d’exemple proposé. Modifiez-le un peu, par exemple une phrase dans l’introduction, et faites une pause : le PDF se recompile tout seul.
3. Créez un Nouveau projet depuis le modèle Rapport ou mémoire et compilez. La première construction est un peu plus lente, car les paquets se téléchargent. La deuxième est rapide.
4. Ouvrez votre propre projet depuis le tableau de bord, en important un `.zip` ou un dossier. S’il compile, c’est terminé. Sinon, le panneau des problèmes nomme la cause, et le journal brut est à un clic.

L’essentiel : les vérifications que vous feriez à la main après l’installation d’une distribution (l’éditeur trouve-t-il `pdflatex`, l’arborescence de paquets est-elle à jour, l’outil de bibliographie se lance-t-il) sont faites par l’application.

## Réponses rapides

**Faut-il savoir ce qu’est Tectonic ?** Non. Il tourne derrière le bouton Compiler.

**Faut-il un compte ?** Non.

**Puis-je rester hors ligne après la première compilation ?** Oui, tant que les paquets sont déjà téléchargés.

**Et les bibliographies ?** biblatex avec biber est inclus. Vous pouvez aussi ajouter une référence depuis un DOI ou un identifiant arXiv, voir [gérer sa bibliographie](bibliographie-latex-doi-arxiv).

## Pour commencer

[Téléchargez Overdesk](../telechargement), compilez le projet d’exemple, puis ouvrez le vôtre. La [page des fonctionnalités](../fonctionnalites) montre le reste.
