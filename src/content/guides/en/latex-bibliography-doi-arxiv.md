---
lang: en
title: "Manage a LaTeX bibliography with DOI and arXiv"
description: "Build a LaTeX bibliography in a .bib file with biblatex and biber, add references from a DOI or arXiv ID, catch duplicates, and cite them with completion."
headline: "A bibliography you do not type by hand."
lead: "A clear workflow for your .bib file, from a pasted DOI to a working citation."
translation: bibliographie-latex-doi-arxiv
query: LaTeX bibliography BibTeX DOI arXiv
updated: 2026-12-09
draft: false
---

The simplest reliable way to manage a LaTeX bibliography is one `.bib` file for the whole project, entries added from a DOI or an arXiv identifier instead of typed by hand, and `biblatex` with `biber` to build the list. Overdesk includes biber and a References pane that does the fetching: paste a DOI, get a clean entry and a `\cite`.

## The three pieces

A bibliography in LaTeX is three parts that work together:

- **A `.bib` file** with one entry per source (`@article`, `@book`, `@inproceedings`), each with a key.
- **A citation** in the text, such as `\cite{smith2023deep}`.
- **A command that prints the list**, here `\printbibliography`, with biber doing the sorting and formatting.

BibTeX is the older tool and `.bib` is its file format. Overdesk uses biblatex with biber, which reads the same `.bib` files.

## Set it up

In your preamble:

```latex
\usepackage[backend=biber]{biblatex}
\addbibresource{references.bib}
```

and at the end of the document:

```latex
\printbibliography
```

The bibliography only fills in after the build runs the engine, then biber, then the engine again. In Overdesk the build handles that sequence and biber is included, so you do not install anything. On Linux, biber needs two system libraries that some recent distributions leave out. If a bibliography does not compile, Overdesk says so and shows the command to run (see the [download page](../download)).

## Add a reference from a DOI or arXiv ID

1. Open the References pane.
2. Paste a DOI or an arXiv ID.
3. Overdesk fetches the reference, gives it a clean key such as `smith2023deep`, adds it to your `.bib` file, and offers to insert the `\cite`.

This is one of the few moments Overdesk goes online: the identifier you typed is sent to the DOI and arXiv services to fetch the reference, and nothing else (the [privacy page](../privacy) lists it). Offline, you can still add an entry by hand.

Two details that help on a long project:

- **Duplicates are pointed out** when the reference is already in the file.
- **Never-cited references are marked**, with a filter to see only them, which is useful before submission.

## Cite with completion

Type `\cite{` and Overdesk completes keys from your `.bib` files. Selecting from the list avoids the usual undefined-citation error caused by one wrong letter. If you do hit `???` in the PDF or an undefined citation, read [understanding LaTeX error messages](understand-latex-errors).

## Check what you fetched

Metadata from a DOI is only as good as what the publisher registered. Before you submit:

- Look at author names and capitalisation of titles (protect acronyms with braces, `{DNA}`).
- Check that conference papers are typed `@inproceedings` and journal articles `@article`.
- Make sure the year and the venue are what you expect.
- Fix entries in the `.bib` file directly. It is plain text.

## Keep one `.bib` per project, or one for everything?

A project folder with its own `references.bib` is easiest to share and to back up. If you reuse the same sources across papers, you can keep a master file and copy the entries you need. Whatever you choose, the file is part of the project folder, so it travels with the rest. Co-authors editing the same `.bib` through [sync](../sync) get changes merged, and nobody's lines are overwritten when both edit the same ones: the other version is kept beside yours.

## When something goes wrong

- **The list is empty.** The build must run the engine, biber, then the engine again. Compile once more, and check that `\addbibresource` names a file that exists in the project.
- **Biber reports an error.** Often a malformed entry in the `.bib`: a missing comma, an unbalanced brace. Open the file, find the entry named in the message, and fix it. Entries added from a DOI are written for you, so errors usually come from entries typed by hand.
- **A key is cited but missing.** Either the key has a typo or the entry was never added. Paste its DOI in the References pane, or write the entry by hand.
- **The same paper appears twice under different keys.** Overdesk points out duplicates when you add a reference that is already there. Keep one key, and search the project (`Ctrl Shift F`) to replace the other with it everywhere.

## A short checklist

1. Add `biblatex` and `\addbibresource` once.
2. Add references with a pasted DOI or arXiv ID.
3. Cite with completion.
4. Compile, and check that no `???` is left.
5. Filter never-cited entries and remove or cite them.
6. Read the `.bib` once before submitting.

## Try it

Overdesk is free for Windows, macOS and Linux. [Download Overdesk](../download) and add your first reference from a DOI. For the rest of the editor, see [the features page](../features).
