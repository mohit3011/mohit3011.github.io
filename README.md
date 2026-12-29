# mohit3011.github.io

My personal website: plain HTML, CSS and JavaScript. There is nothing to install or build.

| File or folder | What it is |
| --- | --- |
| `index.html` | **All the text on the site.** This is the file you will edit almost every time. |
| `style.css` | Colors, fonts and layout. |
| `script.js` | Publication filters and the ease-in as you scroll. |
| `images/` | Portrait, tab icon, profile icons in `images/icons/`, and paper figures in `images/papers/`. |
| `files/` | CV and paper PDFs. |
| `lived_experience_not_found_blog/` | The blog post about the NAACL 2025 paper. |
| `404.html` | "Page not found" page. It also forwards addresses from the old site. |
| `.nojekyll` | Empty file that tells GitHub to publish everything as it is. |

## How to make a change

**On GitHub:** open `index.html`, click the pencil icon, edit, and click **Commit changes**. The live site updates a minute or two after a commit to `master`.

**On your computer:** edit the files, open `index.html` in a browser to check, then commit and push:

```
git add .
git commit -m "Add new paper"
git push
```

Each part of `index.html` starts with a large comment such as `NEWS` or `PUBLICATIONS`, so search for that word to jump to it.

## Add a news item

Copy this line to the top of the list under `NEWS`:

```html
<li><time>Jan 2027</time> <p>Paper accepted to <b>CHI 2027</b> (<a href="https://arxiv.org/abs/0000.00000">arXiv</a>).</p></li>
```

The list scrolls, so you can keep old items.

## Add a publication

Copy this block to the top of the list under `PUBLICATIONS`, and delete any line you don't need:

```html
<article class="pub" data-topics="Mental health, LLM evaluation">
  <div>
    <h3>Paper title</h3>
    <p class="authors"><b>Mohit Chandra*</b>, Second Author*, Third Author</p>
    <p class="venue"><b>ACL 2027</b> Full name of the conference</p>
    <p class="links">
      <a href="https://doi.org/...">Paper</a>
      <a href="https://arxiv.org/abs/...">arXiv</a>
      <a href="files/my_paper.pdf">PDF</a>
      <a href="https://github.com/...">Code</a>
      <a href="https://x.com/...">X post</a>
      <a href="https://www.linkedin.com/posts/...">LinkedIn post</a>
    </p>
    <details>
      <summary>Abstract</summary>
      <p>Abstract text.</p>
    </details>
  </div>
</article>
```

- **Links:** paper and news links open in a new tab by themselves.
- **Topics:** separate them with commas and reuse existing names with the same spelling. A topic gets its own filter button once two papers have it.
- **PDF:** upload it to `files/` and link to it as above. Avoid spaces in file names.
- **Preprint accepted?** Change the text in the `venue` line and add the new link.

### Add its figure

1. Save a figure from the paper in `images/papers/`, about 640 pixels wide. Use one with a white background, because white blends into the page.
2. Add it just above the inner `<div>`, with a short description in `alt`:

```html
<article class="pub" data-topics="Mental health">
  <img src="images/papers/my-paper.png" loading="lazy" alt="What the figure shows">
  <div>
```

A paper without a figure still lines up with the others.

### Show it under "Selected"

Change the first line to `class="pub selected"`. To take a paper out of "Selected", remove the word `selected`.

## Add an award or a position

Copy this to the top of the list under `AWARDS` or `EXPERIENCE`:

```html
<li>
  <time>2027</time>
  <div>
    <h3>Title or role, <span>Organization</span></h3>
    <p>One line about it.</p>
  </div>
</li>
```

## Other common updates

| To change | Do this |
| --- | --- |
| CV | Replace `files/Mohit_CV.pdf`, keeping the same file name. |
| Photo | Replace `images/profile-web.jpg` with a square image, keeping the same file name. It shows as a circle, so keep your face near the middle. |
| Bio, email or profile links | Edit the `ABOUT` part of `index.html`. |
| Profile icons | They are in `images/icons/`. Get others from [simpleicons.org](https://simpleicons.org) and set `fill="#3d5f76"` in the file. |
| Research directions | Edit the three texts in the `RESEARCH` part. Words inside the triangle are in the `<text>` tags just below them. |
| Copyright year | Edit the last lines of `index.html`. |
| Colors | Edit the list at the top of `style.css`. `--paper` is the page background and `--purple` the color that appears when you point at a paper. |

## HTML in one minute

```html
<b>bold</b>   <i>italic</i>   <a href="https://example.com">link text</a>
```

Every opening tag needs its closing tag, such as `<p>` and `</p>`. Write `&amp;` for an "&" in text. If the page looks broken after an edit, a missing closing tag is the usual reason. On GitHub, open the file's **History** to see the last working version.
