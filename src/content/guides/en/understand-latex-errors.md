---
lang: en
title: "Understand LaTeX error messages and fix them"
description: "How to read LaTeX errors such as Undefined control sequence and Missing $ inserted, find the real line, and fix them, with the plain-words help Overdesk gives."
headline: "Read LaTeX errors without the headache."
lead: "How to find the line that broke, what the usual messages mean, and what Overdesk explains for you."
translation: comprendre-erreurs-latex
query: LaTeX error messages
updated: 2026-12-09
draft: false
---

To understand a LaTeX error, find the first error in the log, read the line number TeX gives, and look at that line and the one before it. Most messages come from a handful of causes: a mistyped command, a missing brace, a math symbol outside a formula, or a missing package. Overdesk translates the common ones into plain words and shows you the line, so you rarely have to read the raw log.

## Read the log in the right order

When a compile fails, the log is long, and most of it is noise. A few rules save time:

1. **Look at the first error, not the last.** One mistake early on can cause a dozen later ones. Fix the first, recompile, and many of the others disappear.
2. **Errors begin with `!`.** The line after it says what went wrong, and a line starting with `l.` followed by a number gives the line where TeX noticed it.
3. **The real mistake is often just before.** TeX reports where it realised something was wrong, which can be a line or two after the cause, for example at the end of a paragraph with an unclosed brace.
4. **Warnings are not errors.** The PDF may still build. Deal with them once the errors are gone.

In Overdesk, problems appear in a panel with the line, and as marks in the gutter and the scroll bar, which helps in a long file. The raw log stays one click away, searchable and easy to copy when you need to ask someone for help.

## The messages you will meet

### Undefined control sequence

A command TeX does not know. Most often a typo (`\beign` for `\begin`, `\apha` for `\alpha`), or a command from a package you did not load. Check the spelling first, then whether the package is in the preamble. When the fix is a misspelt command, Overdesk offers a one-click Replace.

### Missing $ inserted

TeX met a math-only symbol outside a formula: an `_` or `^` in plain text, or a command like `\alpha` outside `$...$`. Overdesk shows it as "Math symbol outside a formula", with the line and what to change. Either put the expression in math mode (`$x_1$`) or escape the character (`\_`).

### File `something.sty' not found

A package is missing. In Overdesk the engine fetches packages on the first compile, so this mostly appears when you are offline on a document that has never been compiled. Connect once, compile, and the package is kept. See [writing LaTeX offline](offline-latex-editor).

### Runaway argument, or File ended while scanning

A brace or environment was opened and never closed. Count your `{` and `}`, and check that each `\begin{...}` has its `\end{...}`. Look at the end of the paragraph before the reported line.

### Environment ... undefined, or `\begin{...}` ended by `\end{...}`

An environment name is misspelt, or a `\begin` and `\end` do not match. Compare the two names letter by letter.

### Citation undefined and `???` in the PDF

The bibliography was not built yet, or the key does not match an entry in your `.bib`. Check the key's spelling, and recompile. Overdesk completes `\cite` from your `.bib` files, which avoids most mismatches, and uses biblatex with biber to build the list.

### Overfull `\hbox`

Only a warning: a line is wider than the text block. Often a long URL or an unbreakable word. Ignore it unless the text runs into the margin.

## A method for hard ones

- **Bisect.** Comment out half of the document (select it and use a comment shortcut, or `\iffalse ... \fi`) and recompile. If the error vanishes, it was in that half.
- **Reduce.** Copy the problem into a small new file with the same preamble. If it fails there, you can see what matters.
- **Recompile from scratch.** In the Compile menu, recompile from scratch cleans stale build files. Some errors only exist because an old auxiliary file is out of date.
- **Check your last change.** If it compiled five minutes ago, the cause is in what you edited since.

## When you need help

Copy the raw log from the problems panel and the few lines around the error. If you write to [support](../faq), say which system you use and include the log. On help sites, a minimal example that reproduces the error gets answers fastest.

## Prevent a share of errors

- Use the toolbar and completion for `\ref`, `\cite` and `\begin`, so names are not typed by hand.
- Compile often. The PDF recompiles when you pause, so a mistake shows up while it is still one line.
- Turn on spell checking: it leaves commands and math alone, so misspelt prose is underlined without false alarms on LaTeX.

## Try it

Overdesk is free for Windows, macOS and Linux, and the explanations work without a connection. [Download Overdesk](../download) and see the problems panel on a document of yours.
