# Camille Aubert — website

A demonstration website for a classical pianist. Everything on it is
placeholder content: the name, the biography, the concert dates, the reviews
and the record labels are all invented, and the photographs are stock images
from Unsplash standing in for a real photo shoot.

The site is plain HTML and CSS. There is no WordPress, no theme, no database,
no plugins and no build step. To see it, open `index.html` in a browser.

---

## What's here

```
index.html         Home
biography.html     Long biography, training, distinctions
concerts.html      Calendar — upcoming and past
recordings.html    Discography and video
gallery.html       Photographs, with a click-to-enlarge viewer
teaching.html      Masterclasses, academies, private study
press.html         Reviews, press kit, ready-made short biographies
contact.html       Contact form and direct details

assets/css/site.css    All the styling for every page
assets/js/site.js      Menu, photo viewer, calendar tabs
```

Eight pages, two shared files. That's the whole site.

---

## The everyday jobs

You don't need to understand HTML to do any of these. Open the file in any
text editor, find the text you want to change, type over it, save.

The only rule: **don't touch anything inside angle brackets** — `<p>`,
`<div class="concert">` and so on. Change the words *between* them.

### Add a concert

Open `concerts.html` and find the block marked `CONCERT LIST`. Each date looks
like this:

```html
<li class="concert">
  <div class="concert__date">12 Sep 2026</div>
  <div>
    <h3 class="concert__title">Recital — Miroirs</h3>
    <div class="concert__venue">Wigmore Hall, London</div>
  </div>
  <div class="concert__programme">
    <span>Ravel — Miroirs</span>
    <span>Fauré — Nocturne No. 6</span>
  </div>
  <div class="concert__action">
    <a class="btn btn--ghost" href="contact.html">Tickets</a>
  </div>
</li>
```

Copy the whole block from `<li` to `</li>`, paste it in date order, and change
the four things: the date, the title, the venue, and the programme lines. Add
or delete `<span>` lines to make the programme longer or shorter.

Point the `href="contact.html"` at the venue's real ticket page.

### Move a concert to "Past"

Cut the block, paste it into the second list (the one under
`id="panel-past"`), then make two small changes:

1. `<li class="concert">` becomes `<li class="concert concert--past">`
2. Delete the `<div class="concert__action">…</div>` block — past concerts
   don't need a ticket button.

### Keep the home page in step

The home page shows the next three dates. It has its own copy of them, so when
a date changes, update `index.html` too — look for the block marked
`NEXT CONCERTS`. It's the one piece of duplication in the site; three dates was
judged a fair trade for not needing a database.

### Add a record

In `recordings.html`, find the block marked `DISCOGRAPHY` and copy one
`<article class="album">`. Change the image address, the label and year, the
title and the subtitle.

### Add a photograph

In `gallery.html`, find `GALLERY` and copy one `<button class="gallery__item">`.
Each has two addresses: the small one shown in the grid, and `data-full`, the
large one shown when someone clicks it. `data-caption` is the caption.

To make a photograph double width, add `gallery__item--wide` to its class.

### Change a photograph anywhere

Every photograph is an `<img>` with a `src="…"` address. Replace the address.

For real photographs, put the files in `assets/img/` and write
`src="assets/img/your-photo.jpg"`. Save them at about 2000 pixels wide — big
enough to look sharp, small enough to load quickly.

---

## Changing the look

Open `assets/css/site.css`. The first block is called `DESIGN TOKENS` and
controls the whole site:

```css
--paper:  #faf8f4;   /* page background — warm ivory */
--ink:    #1a1917;   /* headings and main text       */
--accent: #9c7b46;   /* the muted brass colour       */
```

Change `--accent` and every link, date and small flourish on all eight pages
changes with it. The two typefaces are set just below, in `--font-display`
(the serif, used for headings) and `--font-body`.

Nothing else in the stylesheet needs touching to reskin the site.

---

## Adding or renaming a page

Copy an existing page — `teaching.html` is a good starting point — and rename
it. Then add a link to it in the menu.

The menu appears twice in every file: once in the block marked `SITE HEADER`
and once in the mobile menu just underneath. Because there is no template
system, that means editing all eight files. It's a find-and-replace job and
takes a couple of minutes; it's also the only task on the site that does.

If the menu starts changing often, that's the point at which a small static
site generator earns its keep — but it isn't worth the extra machinery for a
site that changes a few times a season.

---

## Making the contact form work

The form on `contact.html` is deliberately inert in this demo. It checks that
the fields are filled in and shows a confirmation, but sends nothing.

To make it live, use a form service (Formspree, Basin and Netlify Forms all
work without a server). Then:

1. Change `<form class="form" data-demo-form novalidate>` to
   `<form class="form" action="https://YOUR-FORM-URL" method="POST">`
2. Delete `data-demo-form` — that attribute is what tells the JavaScript to
   intercept the form instead of submitting it.
3. Delete the note underneath that says nothing is sent.

---

## Putting it online

The site is static files, so it can go almost anywhere: Netlify, Cloudflare
Pages, GitHub Pages, or ordinary shared hosting over FTP. Drag the folder in
and it works. There is nothing to install, patch or keep up to date, and
nothing that can be broken by a plugin update.

---

## Notes on how it's built

- **No build step.** What you edit is what the browser loads.
- **Works without JavaScript.** The menu, photo viewer and calendar tabs are
  enhancements. With JavaScript off, every page still reads and every link
  still works.
- **Keyboard and screen-reader friendly.** The menu, tabs and photo viewer can
  all be operated from the keyboard; images carry descriptions; there's a skip
  link at the top of every page.
- **Respects reduced motion.** The gentle fade-ins turn themselves off for
  anyone who has asked their system to reduce animation.
- **Prints sensibly.** Navigation and buttons drop away when a page is printed.

### Before this goes live

- Replace the stock photographs with a real shoot, and credit the photographer.
- Replace all placeholder text, dates, reviews and record details.
- The `.example` email addresses are deliberately non-functional — swap them
  for real ones.
- The press-kit and streaming buttons currently point at the contact page;
  point them at real files and real streaming links.
