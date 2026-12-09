---
lang: en
title: "Install LaTeX without TeX Live or MiKTeX"
description: "You can use LaTeX without installing TeX Live or MiKTeX. Overdesk includes a TeX engine and biber, and fetches packages when a document first needs them."
headline: "Install LaTeX without a TeX distribution."
lead: "How to get a working LaTeX setup in minutes, and what happens to missing packages."
translation: installer-latex-sans-tex-live
query: install LaTeX without TeX Live
updated: 2026-12-09
draft: false
---

You can use LaTeX without installing TeX Live or MiKTeX by using an editor that carries its own engine. Overdesk does: install the app, open a project, and the first compile fetches the packages the document needs. There is no distribution to choose, update or repair.

## Why people look for this

A classic TeX distribution is large and sets itself up in several places on your system. Typical reasons to avoid it:

- the download and disk footprint, and the time it takes to install;
- administrator rights you may not have on a work or university machine;
- the error everyone meets once, `! LaTeX Error: File 'something.sty' not found`, and the search for which package provides it;
- keeping the distribution and your editor configured to find each other.

None of this is a fault of TeX Live or MiKTeX, which are excellent and the right choice for many people. If you already use one happily, you do not have to change.

## How Overdesk gets around it

Overdesk ships with [Tectonic](https://tectonic-typesetting.github.io/en-US/), a self-contained TeX engine based on XeTeX, and with biber for bibliographies. Tectonic downloads the support files a document asks for instead of requiring a full installation up front.

In practice:

1. Install Overdesk (Windows, macOS or Linux, see the [download page](../download)).
2. On first launch, a short First steps screen asks for your name, where projects live and the theme, checks the LaTeX engine, and offers a sample project.
3. Create a project or open the sample and compile. The first time a document needs a package, Overdesk downloads it once and keeps it.
4. From then on that document compiles without a connection.

You never run a package manager and never see a "file not found" for a package that exists. The cost is that the very first compile of a new kind of document needs the network. See [writing LaTeX offline](offline-latex-editor).

## Installers by system

- **Windows:** a 64-bit installer, or a `.msi` for managed installs.
- **macOS:** one universal app for Intel and Apple silicon.
- **Linux:** an AppImage, a `.deb` for Debian and Ubuntu, and an `.rpm` for Fedora.

Linux has one caveat. biber needs two system libraries that some recent distributions leave out. If a bibliography does not compile, Overdesk says so and shows the command to run.

## Do I lose anything?

Be realistic about trade-offs:

- Overdesk compiles with Tectonic, which is based on XeTeX. A document that depends on a different engine, or on a tool outside the engine, may need changes. Try your project and read the problems panel if it complains.
- Your document still needs its packages. They come from the engine's package archive, so a package that is not available there cannot be fetched.
- A project is a plain folder, so you can open it in another editor with a full TeX installation at any time. Nothing is locked in.

## If you already have a distribution

You can keep it. Overdesk does not use it and does not touch it. Your `.tex` files are the same files either way, which makes it easy to test whether a project builds in Overdesk before you change anything else.

## A first session, start to finish

To see what this looks like, here is a short first session:

1. Install the app and let the First steps screen finish. It takes a minute and checks that the engine works.
2. Open the sample project it offers. Make a small change, such as a new sentence in the introduction, and pause. The PDF recompiles on its own.
3. Create a New project from the Report or thesis template. Compile it. The first build is a little slower, because the packages are being downloaded. The second is fast.
4. Open your own project with the dashboard, by importing a `.zip` or a folder. If it compiles, you are done. If not, the problems panel names the cause, and the raw log is one click away.

The point is that the checks you would do by hand after installing a distribution (can the editor find `pdflatex`, is the package tree up to date, does the bibliography tool run) are done by the app.

## Quick answers

**Do I need to know what Tectonic is?** No. It runs behind the Compile button.

**Does it need an account?** No.

**Can I stay offline after the first compile?** Yes, as long as the packages are already fetched.

**What about bibliographies?** biblatex with biber is included. You can also add a reference from a DOI or arXiv ID, see [managing a bibliography](latex-bibliography-doi-arxiv).

## Get started

[Download Overdesk](../download), compile the sample project, then open your own. The [features page](../features) shows the rest.
