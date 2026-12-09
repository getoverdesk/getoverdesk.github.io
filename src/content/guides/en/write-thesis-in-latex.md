---
lang: en
title: "Write a thesis in LaTeX on your own computer"
description: "How to write a thesis in LaTeX on your own computer: structure the project, one file per chapter, manage references, and keep versions you can trust."
headline: "Write your thesis in LaTeX, on your own computer."
lead: "A practical way to set up a thesis project, and what Overdesk takes off your hands."
translation: ecrire-sa-these-en-latex
query: write a thesis in LaTeX
updated: 2026-12-09
draft: false
---

To write a thesis in LaTeX on your own computer, you need three things: a project folder with one file per chapter, a TeX engine that builds the PDF locally, and a habit of saving versions you can return to. Overdesk gives you the engine and the versions; the structure below is what makes a long document stay manageable.

## Start from a template that compiles

Check first whether your university provides a thesis class. If it does, use it: formatting rules (margins, title page, line spacing) are then handled for you. If it does not, begin with something simple.

Overdesk's New project dialog offers six templates, in English and French: Blank, Article, Report or thesis, Presentation (Beamer), CV and Letter. Choose Report or thesis, set the author, the document language, the paper size and the text size, and you get a project that compiles on day one. The document language picks the template text and the `babel` option, and a project keeps its language once created. The template gallery also has a thesis template.

## Split the thesis into files

One 200-page `.tex` file is hard to search, hard to share and slow to navigate. Use a main file that does nothing but assemble:

```latex
\documentclass[12pt]{report}
\usepackage[T1]{fontenc}
\usepackage{amsmath, amsthm}
\usepackage[backend=biber]{biblatex}
\addbibresource{references.bib}

\begin{document}
\include{chapters/introduction}
\include{chapters/methods}
\include{chapters/results}
\include{chapters/conclusion}
\printbibliography
\end{document}
```

Each chapter lives in `chapters/`. Figures go in `figures/`, data in `data/`. Inside Overdesk, `Ctrl P` opens any file of the project by name, and `Ctrl Shift F` searches all of them, with regular expressions and replace if you need it.

## Compile as you write

The PDF recompiles when you pause typing, so you see the page your sentence landed on. Two habits help on a long document:

- **SyncTeX.** Double-click in the PDF to land on the source line. `Ctrl`-click in the source (or `Ctrl Alt J`) to see the spot highlighted in the PDF. When your supervisor writes "p. 87, second paragraph", you find it in seconds.
- **Read the problems panel.** Overdesk explains common TeX messages in plain words, shows the line, and offers a one-click fix when it is safe. Our guide on [understanding LaTeX error messages](understand-latex-errors) goes through the usual ones.

## Keep references in one `.bib` file

A thesis cites hundreds of sources. Keep a single `.bib` file and let the tool build the list. Overdesk uses biblatex with biber. In the References pane, paste a DOI or an arXiv ID and Overdesk fetches the reference, gives it a clean key such as `smith2023deep`, adds it to your `.bib` and offers to insert the `\cite`. References that are never cited are marked, which helps when you tidy the bibliography at the end. More in [managing a bibliography with DOI and arXiv](latex-bibliography-doi-arxiv).

## Protect the work

A thesis is months of text. Two protections matter more than any formatting trick.

**It is a folder.** An Overdesk project is a plain folder with your `.tex`, `.bib` and image files. Any backup tool works on it: an external disk, your university's storage, a sync client you already use.

**Versions.** If you connect a GitHub account, each project can live in its own private repository, and versions save themselves: after two minutes without typing, after a successful compile (at most once every five minutes), when you close the project, or when you choose Save a version with `Ctrl Alt S`. You can name the state you send out, such as "Supervisor's comments". Sync is optional and stays off until you turn it on. The steps are in [backing up a LaTeX project with GitHub](backup-latex-project-github).

## Working with a supervisor

Overdesk has no review or comment tools yet. What works today: export the PDF, or, with sync on, publish a version of the PDF with a link that only you and your co-authors can open, unless you explicitly tick the consent box for a public link. Comments from supervisors who use Word or PDF annotations still come back outside Overdesk.

## Before the deadline

- Compile from scratch once (Compile menu, recompile from scratch) to make sure nothing depends on stale build files.
- Check the problems panel for warnings you have ignored for months.
- Save a named version of the exact state you submit.
- Export the PDF and keep a copy of the whole folder.

## Next step

Overdesk is free, needs no account and no separate TeX installation. [Download Overdesk](../download) and open your next chapter in it, or read [what it does](../features) first.
