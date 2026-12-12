# Academic personal website

A small static website inspired by the layout of
[Oleg Starykh's website](https://ostarykh.github.io/index.html).
It uses plain HTML, one shared stylesheet and MathJax for equations.
All personal and academic text is a bracketed placeholder. Publications and
Teaching intentionally have no entries or placeholder descriptions.

## Files

| File | What to edit |
| --- | --- |
| `index.html` | Name, affiliation, contact details and short biography |
| `research.html` | Research overview and future projects |
| `publications.html` | Empty page, ready for publications |
| `teaching.html` | Empty page, ready for courses |
| `talks.html` | Talks and presentations |
| `cv.html` | CV text or a link to your real PDF |
| `assets/style.css` | Typography, colors, spacing and responsive layout |
| `assets/profile-placeholder.svg` | Current photograph placeholder |
| `assets/mathjax-config.js` | LaTeX delimiter configuration |
| `files/` | Your future CV, slides or other downloadable documents |
| `.nojekyll` | Tells GitHub Pages to serve these static files directly |

## Preview locally

From this directory, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/>. Save an edit and refresh the browser to see it.
Stop the server with Ctrl+C. No install command or build step is needed.
The pages also open directly from disk; MathJax needs internet access.

## Make changes

1. Replace `[Your name]` in the title and header of all six HTML files.
2. Replace the remaining bracketed text with your own information.
3. Put your photograph in `assets/` (for example, `profile.jpg`). In
   `index.html`, update the image's `src`, descriptive `alt`, and `width` and
   `height` to match the photograph's actual dimensions. CSS limits its size.
4. To activate a CV download, add `files/cv.pdf` and uncomment the link in
   `cv.html`. There is no download link until the file exists.
5. To add content, edit the relevant page inside `<main>`. HTML comments show
   insertion points. Use `<p>` for paragraphs, `<h3>` for subsections and
   `<ul><li>…</li></ul>` for lists. Enter real links only when ready.

Every HTML file contains its own header and navigation so it works without a
template engine or JavaScript. If you change navigation, repeat the change in
all six files. Keep `aria-current="page"` on each page's own navigation link.
All internal links are relative, so the site also works in a subdirectory.

## Write equations

[MathJax 4.0.0](https://docs.mathjax.org/en/v4.0/web/start.html) loads from
jsDelivr on every page. It is the only external runtime dependency. Its version
is pinned; if you update it, change the script URL in all six files together.

Write LaTeX directly in HTML, with one backslash per command:

```html
<p>An inline example: \(a^2 + b^2 = c^2\).</p>

<p>A display example:</p>
\[
  \int_0^1 x^2\,dx = \frac{1}{3}.
\]
```

These are editing examples only; no sample equations appear on the website.
Display equations can also use `$$ ... $$`. Single dollar signs stay ordinary
text. When writing math in HTML, escape `<` as `&lt;` and `&` as `&amp;`.
Wide display equations scroll within their own area on small screens.

## GitHub Pages publishing

Initial publication has been approved. Deployment still requires an authenticated
GitHub CLI with network access. The local helper `.deployment/deploy.sh` performs
the following steps and refuses to replace an existing repository or website:

1. Authenticate GitHub CLI using `gh auth login` if needed.
2. Get the authenticated username with `gh api user --jq .login`.
3. Check `USERNAME/USERNAME.github.io` through GitHub CLI. If it exists, stop
   and preserve it. Authentication, connectivity or API errors do not establish
   that the repository is available.
4. Initialize Git, create a new public `USERNAME.github.io` repository, commit
   the site and push `main`. Add only the intended site files and documentation;
   do not publish local tooling, credentials or preview artifacts.
5. Use the [GitHub Pages API](https://docs.github.com/en/rest/pages/pages)
   to configure branch publishing from `main` at `/`.
6. Wait for the Pages build and verify every page at
   `https://USERNAME.github.io/` before reporting the live URL.

Once published, future changes only need to be committed and pushed to `main`;
GitHub Pages publishes the updated files without a local build step.
