# locainin / software & notes

A personal site with an animated zsh-style introduction, a personal media corner, article previews, a writing archive, and a project gallery. The terminal uses Ripple 0.4.7; Vite 8.3.7 builds the site into static files for GitHub Pages. Bun installs the pinned dependencies from `bun.lock` and runs package scripts; Node.js 22.12 or newer is required by Vite. There is no server runtime to deploy.

## Local development

Use Bun and Node.js 22.12 or newer. Run commands from this directory:

```sh
bun install
bun run dev
```

Open `http://127.0.0.1:4173/`. Stop the server with Ctrl+C.

To preview an unpublished article, put its default export in `drafts/<slug>.mjs` with a `deck`, `description`, `readingMinutes`, and HTML `body`. The development server shows the draft at the corresponding Coming soon route and marks it Draft in the archive. Git ignores this directory and static builds omit it. If the production preview is already running, use `bun run dev --port 5173` to read the draft alongside it.

For the production build and preview:

```sh
bun run build
bun run preview
```

The preview uses the same port, so stop the development server first. Opening the source HTML directly does not compile the terminal or inject its static content.

## Link previews

The build adds canonical, Open Graph, and X card tags using each page’s title and description. The standalone WitnessLane demo receives its tags when the build versions its assets. Check the production preview with `bun run build` and `bun run preview`.

Keep the 1200 × 630 JPEGs in `public/share/`. To give a new article its own card, add `articles/<slug>.jpg` and its image description in `scripts/content/sharing.mjs`. Otherwise the article uses the archive image.

## Deployment

The public site is https://locainin.github.io/ and its source lives in https://github.com/locainin/locainin.github.io.

Push source changes to `main` to run the pinned GitHub Actions workflow in `.github/workflows/pages.yml`. It installs the locked dependencies with Bun 1.4.4, builds with Node.js 24, and publishes only `dist/` to GitHub Pages. The workflow can also be run manually from the Actions tab. Deployment permissions are limited to the publishing job; the build job only reads source and Pages metadata.

GitHub Pages uses the GitHub Actions publishing source with HTTPS enforced. There is no custom domain. Relative asset and page URLs also support repository-prefix hosting.

For a local production build:

```sh
bun install --frozen-lockfile
bun run build
```

`node_modules/`, `dist/`, local test suites, benchmarks, generated ZIPs, caches, logs, and `.env` files are excluded from the public source repository. Keep `bun.lock`, source files, `public/`, and media assets committed. The GIF fallbacks and lossless video previews are both used by the site.

The current release contains only Pacing the Frontier and NSA Codebreaker 2026, both labeled Coming soon. A fresh build removes deleted routes from the deployed output.

## Rights

The original site code and content are all rights reserved; see [COPYRIGHT.md](COPYRIGHT.md). No open-source license is granted. Third-party materials retain their own terms and rights, and their software/font notices are kept in `public/licenses/` and copied to the site.

## Editing

- **Intro text and timing:** `src/terminal/sequence.mjs` holds the handle, commands, description, and typing stages
- **Terminal replies:** `src/terminal/commands.mjs` holds the supported commands, personal notes, and directory links
- **Terminal markup:** `src/terminal/TerminalIntro.tsrx` supplies both the compiled browser component and the static build output
- **Content metadata:** `src/data/article-index.mjs` and `src/data/projects.mjs` supply homepage previews, archive entries, and article headers. Articles with `featured: true` and projects with `home: true` get a homepage shortcut
- **Home composition:** `index.html` holds the page structure and content markers. The featured shortcuts link to the gallery and the WitnessLane demo.
- **Articles:** To publish a draft, move its module to `src/data/articles/<slug>.mjs`, set `status: 'published'` and add `publishedOn` in YYYY-MM-DD format to the index record. The build loads the article body, deck, description and reading time from the module. The homepage terminal uses the index alone.
- **Add an article:** create `articles/<slug>/index.html` using a forthcoming page as a template, update its `article-detail:<slug>` marker, and add the matching metadata record. The build discovers HTML files automatically.
- **Projects** The compact index links to every project in gallery order using its permanent slug. Setting `home: true` also features it on the homepage. WitnessLane and the algorithm diagrams share playback controls. With reduced motion, Next steps through static results.
- **Shared rendering:** `scripts/content/render.mjs` renders navigation, previews, archives, and article headers during the build. Directory routes use relative links so direct visits and refreshes work under a repository prefix
- **Appearance:** shared colors, fonts, navigation, and footer live in `assets/css/base.css`; page layouts live in `home.css`, `projects.css`, `terminal.css`, `article.css`, `archive.css`, `witnesslane.css`, `algorithms.css`, and `notification.css`
- **Article opening:** `src/articles/` and `article-intro.css` provide a non-blocking SVG starfield across the article title background, with a sun, crescent moon, shooting stars, and a slowly rotating galaxy. It fades in over 1.3 seconds and is removed after ten seconds; reduced motion and hidden pages skip it
- **L2Solver illustration:** `assets/l2solver/` illustrates seven CLI examples using abbreviated synthetic output. The overview doubles as the reduced-motion poster. Rebuild the GIF, poster, and video with `bun run render:l2solver` using Python 3, Pillow 10.4+, Fontconfig, JetBrains Mono (regular and bold), and FFmpeg
- **ProtonInformer illustration:** `assets/proton/` holds the GIF, poster, and workflow sources. Rebuild it with `bun run render:proton`; its renderer uses the same installed Python/Pillow/FFmpeg tools as the steganography illustration
- **Steganography illustration:** `assets/stego/` contains the primary GIF, reduced-motion poster, original cover art, source references, and generation prompt. Rebuild it with `bun run render:stego`; rendering requires Python 3, Pillow, Fontconfig, and FFmpeg
- **Notification demo:** `scripts/content/notification.mjs` supplies shared markup, `src/notifications/` handles quiet mode and clear/restore, and `notification.css` styles the preview. It uses sample notifications and does not connect to a desktop daemon
- **Personal media:** `assets/media/` contains optimized silent loops and still posters derived from the supplied MP4 and GIF. Playback controls live in `src/media/controller.mjs`
- **Theme behavior:** `assets/js/theme.js` initializes the selected theme before paint and manages the toggle on every page

Rebuild after source edits before publishing. The `dist/` directory is generated output.

## Behavior and accessibility

The terminal runs a 24-second browser-side zsh-style session. It types `whoami`, displays an ASCII handle immediately, types `cat about.txt`, leaves six seconds to read the description, then types `sl`. The completed command stays visible for 600 ms before a locomotive with cycling wheels and smoke takes over the fixed terminal viewport, clears, and restarts. Command typing uses 400 ms per character. Stop ends the loop and focuses the interactive prompt; Play starts the loop again from the beginning. The clock sleeps between changes and suspends when the terminal or tab is out of view. Reduced motion starts at the interactive prompt without scheduling animation.

The full introduction is prerendered. Local fonts finish loading before the browser component mounts, and the complete intro stays visible until the first command character is ready. The terminal keeps a fixed stage during typing, train, and reset phases, while the interactive state grows to show complete replies and enlarged text. The accessible heading remains the plain-text handle while the visible output uses ASCII art. Buttons and links have visible keyboard outlines; the command field uses its native caret without a focus box or visible hints.

The prompt responds to `help`, `ls`, `cd`, `whoami`, `pwd`, `cat`, `sl`, and `clear`. Simple quoting and escapes are accepted; unfinished quotes and shell operators return an error rather than running a partial command. Listing accepts `-a`, `--all`, `-l`, combined flags such as `-al` or `-la`, and flags separated by spaces. Long listings show conventional virtual file permissions (`-rw-r--r--`) and directory permissions (`drwxr-xr-x`), link counts, the public site handle as owner/group, and file content sizes. These describe the simulated site tree, not the host machine. Hidden listings include `.` and `..`. Known paths, root aliases, and article subdirectories are resolved through one shared tree; unsupported options and nonexistent paths return useful errors. `cd articles` and `cd projects` open their site pages using links that also work below a repository hosting prefix. Arrow Up and Down browse the fifty most recent commands and restore an unfinished draft. History stays in memory. `clear` removes the entire visible transcript while keeping the prompt, accessible heading, and history. Ctrl+L clears the display without discarding a draft. Empty submissions leave the current display alone. A cleared screen stays cleared after a manual train. A typed `sl` plays the train once and returns to the prompt; input never reaches a system shell. Other replies are local text and links, with one response replacing the last. The regular navigation remains available throughout. Hidden files use the same plain-text rendering as ordinary replies.

The train art is adapted from [Toyoda Masashi's sl](https://github.com/mtoyoda/sl); its copyright and redistribution notice are preserved in `public/licenses/SL-LICENSE.txt` and included in the build. First visits follow the system color scheme and its changes. The labeled light/dark switch updates its icon and accessible state, and stores an explicit choice locally; that choice takes precedence over system appearance. Blocked storage does not prevent theme controls from working, and a manual choice remains active for the current page.

The three regular video loops release their decoders when out of view and resume at the saved time. Each has play/pause controls, including the supplied [Tenor clip](https://tenor.com/view/f-gif-4760985315022978212) on the articles archive. That 1.2-second clip is served locally as a silent 498×280 MP4 with a still poster. L2Solver, InPlainSight, and ProtonInformer use lossless RGB VP9 video when supported, with their original GIFs as fallbacks. Every decoded frame and timestamp is checked against the GIF. Their independent stop/play controls still return to the same posters; reduced motion starts on the poster. Unsupported playback or decode errors retain the GIF controls. Reduced motion leaves their still posters visible until playback is requested; hidden tabs and offscreen players pause playback, and a manual pause persists when returning. Offscreen project videos also release their source and decoder; they restart from the beginning when visible, matching the GIF restart behavior. Without JavaScript, the regular clips keep native browser playback controls, and the original GIF pictures remain available. With reduced motion, those pictures select their still posters. JavaScript replaces native controls only after the existing custom controls are installed, and restores them if the player is removed. Contextual `<noscript>` notes explain the video controls, article index, project links, static terminal, and notification preview; the site content and navigation remain available. The dance video plays its full 72-second duration before looping, with its complete frame preserved at 640×360. The original 2.45-second GIF is encoded as a 400×224 MP4. All videos are served without audio tracks.

Lossless videos are larger downloads than the GIFs but avoid retaining the entire decoded GIF frame cache. The player loads them only while visible. `bun run encode:animations` rebuilds them from the approved GIFs; the render commands also run this encoding step.

Project pictures select a still poster while browser scripting is enabled, then the controller chooses video or GIF playback. This avoids a speculative GIF download before scripts initialize. Browser-level JavaScript disabling still selects the animated GIF, or its still poster for reduced motion. A content blocker that prevents only the site script from loading may leave the still poster visible.

The bundled Ripple runtime and its shared runtime helpers retain their MIT notice in `public/licenses/Ripple-MIT.txt`, copied unchanged from the installed package.

All fonts and assets are local. There are no analytics, remote fonts, or runtime third-party asset requests. Font licenses are included in `public/licenses/` and copied into the production build.

Editorial headings use the static Heart variant of [Geist Serif 1.9.0](https://github.com/vercel/geist-font/releases/tag/v1.9.0), under the SIL Open Font License 1.1. Archivo handles the interface, article text and subheadings. Georgia is used for article subtitles and italic notebook accents. IBM Plex Mono handles terminal text and technical labels.

## Browser security policy

Production HTML includes a Content Security Policy generated during the build. It authorizes the exact inline theme initializer by SHA-256 hash, allows the local resources needed by the site, and restricts other content sources. Development output keeps Vite hot reload available. No analytics or third-party scripts are loaded.
