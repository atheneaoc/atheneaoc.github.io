---
# ─────────────────────────────────────────────────────────────
# EXAMPLE PROJECT — a template, not a real project.
# `draft: true` keeps it off the public site.
# To create a project: copy this whole folder, rename it
# (e.g. p-01-gallery-raval), replace images and text,
# and delete the `draft` line.
# ─────────────────────────────────────────────────────────────
title: Example project — replace this title
number: 1                    # shown as P–01. Never reuse a number.
year: 2026
categories: [cultural]       # residential, commercial, cultural, ephemeral
context: academic            # academic, personal, competition, professional
institution: ""              # optional: school name, if you want to show it
location: Barcelona          # optional
area: "120 m²"               # optional
status: concept              # optional: concept, unbuilt, built
role: ""                     # optional: e.g. "Concept, layout, visualisation"
team: ""                     # optional: real collaborators only
summary: One or two sentences that explain the project. They appear on the Home, in the Work index and in Google results.
cover: ./cover.jpg
coverAlt: Describe the cover image for people who cannot see it.
featured: true               # true = shown in "Selected Work" on the Home
draft: true
---

Start with a short introduction to the project: the brief, the place and the question the design answers. Two or three paragraphs are enough; let the images carry the rest.

:::chapter{n="01"}
## Concept
:::

Explain the idea behind the space. This text sits in a narrow column, offset to the right, like the body of a magazine article.

:::offset{side="left"}
![Physical model, view from the entrance](./model-01.jpg)
Working model, card and basswood, 1:50.
:::

:::chapter{n="02"}
## Layout
:::

:::drawing{scale="1:100"}
![Ground floor plan](./plan-01.jpg)
Ground floor plan.
:::

Describe circulation, the order of uses and the key decisions of the plan.

:::chapter{n="03"}
## Materiality
:::

:::materials{title="Material palette"}
- #C9B8A6 Oak: oiled, natural
- #E6DFD5 Lime plaster: hand-trowelled
- #8C8780 Terrazzo: grey aggregate, honed
- ![Linen sample](./detail-01.jpg) Linen: undyed, heavy weave
:::

:::grid{cols="2"}
![Detail of a material junction](./detail-01.jpg)
![Model detail under natural light](./model-01.jpg)
Material studies and model details.
:::

:::full
![Interior render, main space](./render-01.jpg)
Main space, final render.
:::

:::process
1. **Research** — references, site visit, programme.
2. **Concept** — diagrams and first models.
3. **Development** — plans, sections and materials.
4. **Communication** — renders, boards and presentation.
:::
