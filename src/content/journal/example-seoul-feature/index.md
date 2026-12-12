---
# ─────────────────────────────────────────────────────────────
# EXAMPLE ARTICLE — shows every editorial block.
# `draft: true` keeps it off the public site.
# Copy the folder to start a new article, then delete `draft`.
# ─────────────────────────────────────────────────────────────
title: Example feature — replace this title
dek: The standfirst. One or two sentences that open the article and appear in listings.
date: 2026-12-09
format: feature              # feature, essay, space-file, visual-essay, note
issue: 01-seoul              # optional: the issue file name, without .md
issueOrder: 1                # optional: position in the issue → shown as 01.01
topics: [architecture, interiors]   # architecture, interiors, materiality, culture, spatial-exploration
place: Seoul                 # optional
cover: ./cover.jpg
coverAlt: Describe the cover image for people who cannot see it.
photoCredit: ""              # optional: "Photographs by …" if they are not yours
draft: true
---

The first paragraph opens the piece. Write as you would for a printed magazine: a place, a moment, an observation. Paragraphs are set in a comfortable reading column.

A second paragraph continues the story. **Bold** and *italic* work as usual, and so do [links](https://www.example.com).

:::full
![A street seen at dusk](./street.jpg)
A full-bleed image runs from edge to edge. The text under the image becomes the caption.
:::

:::chapter{n="01"}
## A chapter title
:::

Long features can be divided into numbered chapters.

:::quote{cite="Name of the person quoted"}
A short pull quote, set large. Only real quotes, with their real author.
:::

:::offset{side="right"}
![A detail of a facade](./detail-b.jpg)
An offset image sits to one side, leaving white space on the other.
:::

Text continues after the offset image.

:::spacefile{title="Space file"}
- Name: Name of the space
- Architect: Architect or studio
- Location: Neighbourhood, Seoul
- Year: Year of completion
- Programme: Café, gallery, shop…
- Visited: Month and year of your visit
:::

:::grid{cols="3"}
![Detail A](./detail-a.jpg)
![Detail B](./detail-b.jpg)
![Detail C](./detail-a.jpg)
A grid of two or three images with one shared caption.
:::

:::aside
An aside is a short note in a narrow column: context, a definition or a practical tip.
:::

:::drawing{scale="1:200"}
![Sketch plan of the space](./plan.jpg)
Plans and sections sit on a stone background with their scale.
:::

:::materials
- #B9A58C Wood: stained ash
- #D8D2C8 Concrete: board-marked
- #4A4744 Steel: blackened
:::

The article ends here. The next and previous articles are linked automatically.
