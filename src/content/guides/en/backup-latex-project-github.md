---
lang: en
title: "Back up and sync a LaTeX project with GitHub"
description: "Back up a LaTeX project and sync it across computers with GitHub, without learning git: connect once, put the project online, and versions save themselves."
headline: "Back up your LaTeX project without learning git."
lead: "How Overdesk puts a project on your own GitHub account, and what it does automatically."
translation: sauvegarder-projet-latex-github
query: back up LaTeX project GitHub
updated: 2026-12-09
draft: false
---

You can back up and sync a LaTeX project with GitHub without learning git by letting your editor do it. In Overdesk you connect your GitHub account once, click a button in the status bar, and the project goes into a private repository on your account. Versions then save themselves, and the project appears on your other computers.

## What you need

- Overdesk, installed. Sync is optional: without it, everything stays on your computer.
- A free GitHub account. Overdesk has no server of its own, so the copy lives on your account, one private repository per project.

## Step by step

### 1. Connect GitHub

Go to Settings › Projects and sync. Overdesk shows a code to enter on github.com, so no password goes through the app. The connection is kept in your system's keychain, never in a file.

### 2. Put a project on GitHub

Click On this computer in the status bar. Overdesk creates a private repository named after the project and sends it there. A project that already has its own repository is used as it is.

### 3. Open it on another computer

On the other machine, connect the same account and use Get my projects. It lists the Overdesk projects of your GitHub account and gets a copy of any of them. You can also import any online project of your account, made with Overdesk or not; nothing is sent back when you import it.

## When versions are saved

You do not press a save-a-version button. A version is saved:

- after two minutes without typing;
- after a successful compile, at most once every five minutes;
- when you close the project;
- whenever you choose Save a version (`Ctrl Alt S`), with a message of your own.

Name the important ones, such as "ICML submission" or "Supervisor's comments". Marked versions show in Activity.

Offline, versions are counted in the status bar and sent when the network comes back, whether or not the project is open.

## What it looks like in a normal week

Monday you open the project and write. Overdesk saves versions on its own as you pause and compile. On Wednesday you work on a laptop on a train with no signal: versions are counted in the status bar. On Thursday, back on the office computer, you use Get my projects, open the project, and your changes are there. You never typed a git command, and you never resolved a conflict by hand.

## What is not sent

Some things stay on your computer even with sync on: tags, the archive and the trash, the compiled PDF and build files, and the link between a project and its repository. They live in the project's hidden `.overdesk` folder. Files above 50 MB trigger a warning, and above 100 MB, GitHub's limit, a file stays on this computer only.

## Is this a real backup?

It is a copy on another service, which protects against a lost laptop. A good backup habit still has several layers. The folder itself can go to an external disk or your institution's storage, because a project is a plain folder. Use GitHub as one layer, not the only one. And GitHub has its own terms; the repositories are on your account and under your control.

## Co-authors, briefly

The same setup lets others in. Invite a co-author by their GitHub username; they need Overdesk and a free GitHub account, and they join from their home view. Changes arrive without a merge dialog, announced by name, and any change can be undone. If you both edit the same lines, your text stays and the other version is kept whole beside it, in a file named after its author and the time. Overdesk never writes conflict marks into your files. Details are on the [sync page](../sync).

## If you want to stop

Disconnect at any time. Overdesk forgets the connection on that computer. Projects stay on the computer and on GitHub, and sync resumes when you reconnect.

## What about using git yourself?

You can. Your project is a folder, so another editor or git on the same files works: when another program changes a file open in Overdesk, the change is merged into the text, and if both sides changed the same lines, the disk version is kept beside yours.

## Privacy

Overdesk talks to GitHub only once you connect it. The [privacy page](../privacy) lists every network use.

## Try it

[Download Overdesk](../download), write a few lines, and put one project online to see how it goes. The rest can stay local.
