# NatalTiger26.github.io

Source of my personal website, built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions on every push to `main`.

Live at https://nataltiger26.github.io

## How to update

| To change | Edit |
| --- | --- |
| Name, links, "Currently" line, CV PDF, photo | `src/data/site.ts` |
| News | `src/data/news.ts` (copy a line, newest first) |
| A project | `src/content/projects/<name>.md` |
| A note | `src/content/notes/<name>.mdx` |
| CV page | `src/pages/cv.astro` |
| About, Open questions, Beyond the lab | `src/pages/about.astro`, `questions.astro`, `beyond.astro` |
| Colours | `src/styles/global.css` (top of the file, light and dark) |

### Add a project

Create `src/content/projects/my-project.md`:

```md
---
title: Full title of the project
short: Short title for cards
summary: One or two sentences.
status: Ongoing
period: Jan 2027 to now
context: Course or supervisor
group: current        # or earlier
featured: false       # true puts it on the home page
order: 5              # lower comes first
page: true            # false if there is no full write-up yet
highlights:
  - One point.
repo: https://github.com/NatalTiger26/...
---

The full write-up goes here, in Markdown.
```

### Add a note

Create `src/content/notes/my-note.mdx` with `title`, `date`, `summary` and `tags` in the front matter. Math works with `$...$` and `$$...$$`. Interactive figures live in `src/components/figures/`.

### Add the CV PDF or a photo

Put the file in `public/cv/` or `public/images/`, then set `cvPdf` or `photo` in `src/data/site.ts`.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # checks that everything builds
```
