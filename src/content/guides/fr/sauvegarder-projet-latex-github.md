---
lang: fr
title: "Sauvegarder un projet LaTeX avec GitHub sans git"
description: "Sauvegarder un projet LaTeX et le retrouver sur vos autres ordinateurs avec GitHub, sans apprendre git : connexion unique, projet en ligne, versions auto."
headline: "Sauvegarder son projet LaTeX sans apprendre git."
lead: "Comment Overdesk met un projet sur votre propre compte GitHub, et ce qu’il fait tout seul."
translation: backup-latex-project-github
query: sauvegarder projet LaTeX GitHub
updated: 2026-12-09
draft: false
---

On peut sauvegarder et synchroniser un projet LaTeX avec GitHub sans apprendre git, en laissant l’éditeur s’en charger. Dans Overdesk, vous connectez votre compte GitHub une fois, vous cliquez sur un bouton de la barre d’état, et le projet part dans un dépôt privé de votre compte. Les versions se font ensuite toutes seules, et le projet apparaît sur vos autres ordinateurs.

## Ce qu’il vous faut

- Overdesk, installé. La synchro est facultative : sans elle, tout reste sur votre ordinateur.
- Un compte GitHub gratuit. Overdesk n’a pas de serveur à lui : la copie vit sur votre compte, un dépôt privé par projet.

## Pas à pas

### 1. Connecter GitHub

Allez dans Réglages › Projets et synchro. Overdesk affiche un code à saisir sur github.com : aucun mot de passe ne passe par l’application. La connexion est gardée dans le trousseau de votre système, jamais dans un fichier.

### 2. Mettre un projet sur GitHub

Cliquez sur Sur cet ordinateur dans la barre d’état. Overdesk crée un dépôt privé au nom du projet et y envoie le contenu. Un projet déjà relié à son propre dépôt est utilisé tel quel.

### 3. L’ouvrir sur un autre ordinateur

Sur l’autre machine, connectez le même compte et utilisez Récupérer mes projets. Vous voyez la liste des projets Overdesk de votre compte GitHub et obtenez une copie de celui que vous voulez. Vous pouvez aussi importer n’importe quel projet en ligne de votre compte, fait avec Overdesk ou non ; rien n’est renvoyé à l’import.

## Quand une version est enregistrée

Vous n’avez aucun bouton à presser. Une version est enregistrée :

- après deux minutes sans frappe ;
- après une compilation réussie, au plus une toutes les cinq minutes ;
- à la fermeture du projet ;
- quand vous choisissez Enregistrer une version (`Ctrl Alt S`), avec un message de votre choix.

Nommez les importantes, comme « Soumission ICML » ou « Remarques du directeur ». Les versions marquées apparaissent dans Activité.

Hors ligne, les versions sont comptées dans la barre d’état et envoyées au retour du réseau, projet ouvert ou non.

## Une semaine ordinaire

Le lundi, vous ouvrez le projet et vous écrivez. Overdesk enregistre des versions de lui-même quand vous faites une pause et compilez. Le mercredi, vous travaillez dans un train sans réseau : les versions sont comptées dans la barre d’état. Le jeudi, de retour sur l’ordinateur du bureau, vous utilisez Récupérer mes projets, vous ouvrez le projet et vos changements sont là. Vous n’avez tapé aucune commande git, ni résolu aucun conflit à la main.

## Ce qui n’est pas envoyé

Certaines choses restent sur votre ordinateur même avec la synchro : les tags, les archives et la corbeille, le PDF compilé et les fichiers de construction, et le lien entre un projet et son dépôt. Elles vivent dans le dossier caché `.overdesk` du projet. Un fichier de plus de 50 Mo déclenche un avertissement, et au-delà de 100 Mo, la limite de GitHub, il reste sur cet ordinateur seulement.

## Est-ce une vraie sauvegarde ?

C’est une copie sur un autre service, ce qui protège d’un portable perdu. Une bonne habitude de sauvegarde garde plusieurs couches. Le dossier lui-même peut aller sur un disque externe ou le stockage de votre établissement, puisqu’un projet est un dossier ordinaire. Faites de GitHub une couche, pas la seule. GitHub a ses propres conditions ; les dépôts sont sur votre compte et sous votre contrôle.

## Les co-auteurs, en bref

La même mise en place laisse entrer les autres. Invitez un co-auteur par son nom d’utilisateur GitHub : il lui faut Overdesk et un compte GitHub gratuit, et il rejoint le projet depuis sa vue d’accueil. Les changements arrivent sans fenêtre de fusion, annoncés par nom, et tout changement peut être annulé. Si vous modifiez les mêmes lignes, votre texte reste et l’autre version est gardée entière à côté, dans un fichier au nom de son auteur et de l’heure. Overdesk n’écrit jamais de marques de conflit dans vos fichiers. Les détails sont sur la [page de synchro](../synchronisation).

## Pour arrêter

Déconnectez-vous quand vous voulez. Overdesk oublie la connexion sur cet ordinateur. Les projets restent sur l’ordinateur et sur GitHub, et la synchro reprend à la reconnexion.

## Et si je veux utiliser git moi-même ?

Vous pouvez. Votre projet est un dossier : un autre éditeur ou git sur les mêmes fichiers fonctionne. Quand un autre programme modifie un fichier ouvert dans Overdesk, le changement est fusionné dans le texte, et si les deux côtés ont changé les mêmes lignes, la version du disque est gardée à côté de la vôtre.

## Confidentialité

Overdesk ne parle à GitHub qu’une fois que vous l’avez connecté. La [page de confidentialité](../confidentialite) liste chaque usage du réseau.

## À essayer

[Téléchargez Overdesk](../telechargement), écrivez quelques lignes et mettez un projet en ligne pour voir. Le reste peut rester local.
