---
lang: en
title: "Offline LaTeX editor: write with no connection"
description: "An offline LaTeX editor needs a TeX engine on your computer. Overdesk bundles one, so once packages are fetched, you write and compile with no network."
headline: "Write LaTeX with no connection."
lead: "What an offline LaTeX setup needs, and what Overdesk already does for you."
translation: editeur-latex-hors-ligne
query: offline LaTeX editor
updated: 2026-12-09
draft: false
---

An offline LaTeX editor is one where the TeX engine runs on your own computer, so compiling never depends on a server. Overdesk is built that way: the engine ships inside the app, your project is a folder on your disk, and once the LaTeX packages your document uses have been downloaded one time, writing and compiling need no network at all.

## What offline really requires

Three things have to live on your machine, not on someone else's:

- **The editor**, so you can type with no page to load.
- **The TeX engine**, because the PDF is produced by compiling your source. A browser editor sends your files to a server for this step.
- **The LaTeX packages** your document loads (`amsmath`, `biblatex`, a thesis class and so on).

The third one is where most offline setups fail. A package that is missing on a train is a package you cannot get. The fix is to make sure everything the document needs has been fetched before you leave.

## What Overdesk does about it

Overdesk comes with its own engine, [Tectonic](https://tectonic-typesetting.github.io/en-US/), and with biber for bibliographies. Tectonic is described by its authors as self-contained: it downloads support files when a document needs them and keeps going. In Overdesk that means:

1. The first time a document compiles, the packages it needs are downloaded once.
2. They are kept on your computer.
3. Every later compile works without a connection.

So the one moment you need the network is the first compile of a new kind of document. The [download page](../download) says the same thing, and the [privacy page](../privacy) lists every other time the app goes online (a DOI or arXiv lookup, the update check, and GitHub if you turned sync on).

## A short routine before you go offline

You do not need to understand any of this to benefit from it. Just do this once per kind of document:

1. Open your project while you are still connected.
2. Compile it once, from start to finish. If you use a bibliography, make sure the references build.
3. If you plan to use a package you have never used (a new class, a TikZ library), add it to a scratch file and compile now.
4. Disconnect. Write and compile as much as you like.

If you start a project from one of the [six templates](../features), compile it once while online for the same reason: that first build is what fetches the packages.

## What still works, and what waits

Working with no connection:

- editing, the PDF preview that recompiles when you pause, and SyncTeX in both directions;
- spell checking, because the English and French dictionaries are on your computer;
- search across the project, completion of `\cite` from your `.bib` files, and the explanations of LaTeX errors.

Waiting for a connection:

- adding a reference from a DOI or an arXiv ID, since Overdesk has to fetch it. You can still type an entry into the `.bib` by hand;
- GitHub sync, if you use it. Versions saved offline are counted in the status bar and sent when you are back online, whether or not the project is open. See [sync and co-authors](../sync);
- the update check.

## Offline and your files

Because a project is a plain folder, your files do not depend on the app being online or even running. Copy the folder to a USB stick, back it up with any tool, open it with another editor. Overdesk has no account system and no server of its own, so there is nothing to sign in to.

## Questions people ask

**Does Overdesk work offline on the first launch?** The app does. A document's first compile is the step that needs the network, to fetch packages.

**Do I need to install TeX Live or MiKTeX?** No. The engine is built in. If you are comparing setups, see [installing LaTeX without TeX Live or MiKTeX](install-latex-without-tex-live).

**Is anything sent while I am offline?** No. Overdesk has no telemetry and no analytics.

## Try it

Overdesk is free for Windows, macOS and Linux, with no account. [Download Overdesk](../download), compile your document once while you are connected, and take it anywhere.
