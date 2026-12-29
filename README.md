# Research Lab Website

Showcases CORE research lab!

## Structure
- **/app** – Routes for the website (`/projects`, `/projects/<slug>`, `/publications`, `/publications/<slug>`, `/team`, `/artwork`)
- **/Components** – Reusable components used across `/app`
- **/data** – Curated site content and local image assets
- **/data/publications/posters** – Every poster image, one file per poster
- **/public/photos** – Drop-in folder for the homepage photo album
- **/Papers** – Generated publication JSON plus Semantic Scholar sync configuration

## Tech Stack
- [React](https://reactjs.org/) with [Next.js](https://nextjs.org/)  
- JavaScript  
- [Tailwind CSS](https://tailwindcss.com/)  

## Getting Started
To run the project locally:
```bash
git clone <repo-url>
cd core_lab_website
npm install
npm run dev
```

## Adding a Project

Projects have their own page at `/projects`, grouped by research theme, each linking to `/projects/<slug>`. A switch at the top shows them all in one sortable table instead (`/projects?view=all`). Adding one takes two files.

1. Add an entry to `projectEntries` in `data/projects/index.js`. Alongside the copy and the image, it carries:
   - `theme` – a key from `themeEntries` in the same file, which decides the section it is listed under. The smaller systems in `otherTools` carry one too. An unknown key fails the build.
   - `people` – team **slugs**, not names. Each slug is looked up in `data/members/index.js`, so a project page links straight to the member page and can never disagree with it. An unknown slug fails the build rather than dropping someone silently. The page splits them itself from the team groups: current members are listed under CORE Lab, *Frequent Collaborators* under Collaborators with their institution, and *Alumni* under Past Contributors. Moving someone to an alumni group updates every project they are on.
   - `publications` – imported from `Papers/Projects/<slug>_papers.json`.
2. Add a `projects.<slug>` block to `Papers/semantic-scholar.config.json` naming that output file and selecting the project's papers by DOI, Semantic Scholar paper ID, or exact title. The next sync writes the JSON.

Each member has a `role` and an `institution`, kept apart so a project page can list a collaborator by institution alone. Everywhere else shows them joined as "Role, Institution".

## Updating Team Profiles

Team profiles live in `data/members/index.js`. Add current undergraduate students to `currentUndergraduateStudents` and use their confirmed university for `institution`. Import a supplied portrait from `data/members/assets/`; profiles without a portrait use the default image.

Leave `bio` empty (or omit it from `basicProfile` details) until there is specific information about the person. `getMemberBio` generates a default from their name, role, and institution for both the profile page and its metadata. For example: "Ana Mayer is an undergraduate student at the University of Toronto Mississauga working with the CORE Lab." Researchers, incoming graduate students, and alumni get wording appropriate to their role. Add a custom bio for individual studies, interests, or contributions; avoid copying the default into each profile.

For alumni, maintain their current job or studies in `currentPosition`, which appears beneath their role on the profile page. Preserve personal bios that describe their background, career, or institutional connection, even when brief or when some details also appear in other profile fields. Use the default for missing bios and generic lab-membership statements.

## Adding a Poster

Posters live in the *Poster Showcase* on the publications page, each with its own page at `/publications/<slug>` showing the poster, its abstract, and its citation. The venue is a free-text label on each poster, so a poster from any conference is added the same way.

1. Save the poster image (PNG, JPG, or WebP; the full-resolution export is fine) in `data/publications/posters/`, named event, year, then topic, lowercase with hyphens (for example `iticse-2025-self-explanation-timing.png`). Every poster lives in this one folder.
2. Add an entry to `posterItems` in `data/publications/index.js`: a `slug` for the URL, the `conference` label to show (for example `SIGCSE TS 2026`), the `title`, the imported `image`, and the `doi` if the paper has one (or an `eventUrl` for the venue's page if it has none).
3. Give it a citation. Add a selector for the paper to `posters.selectors` in `Papers/semantic-scholar.config.json`, then run `npm run sync:publications` to write it into `Papers/Posters/poster_papers.json`.
   - **The paper is on Semantic Scholar** – select it by `doi` (or `paperId`). The sync fills in authors, venue, year, abstract, and BibTeX.
   - **It is not indexed yet** – add the record to `Papers/Posters/poster_papers.json` by hand and select it by `title` in the config. For a published paper, `title`, `author`, `year`, `booktitle`, and `abstract` are enough. For a poster that is not published, give only `title`, `author`, and `year` — no venue and no `bibtex` — and its page lists the authors instead of a citation. The sync keeps a selected record it cannot find upstream, so the hand-written entry survives later runs; it prints a `Used existing poster publication` warning each time as a reminder. Once the paper is indexed, switch the selector to its DOI and the next sync replaces the record.

The website matches a poster to its citation by DOI, falling back to the exact title, so a poster without a DOI still gets its abstract and citation.

## Adding Photos

1. Place a JPG, PNG, WebP, or AVIF file in `public/photos/`.
2. Add its exact filename to [the album caption file](data/photos/captions.mjs). Set `caption` to the text that appears under the photo in both the album and the full-screen viewer. You can also set `alt` to describe visual details for screen readers.

Photos appear on the next build or development refresh. A photo without an entry uses a caption derived from its filename. An empty folder hides the album.

- Photos show in a random order, reshuffled on every visit.
- Full-size originals are fine: Next resizes them on demand. iPhone HEIC files are skipped with a warning during the build, so export those as JPG first.

The album shows one photo per page: one page at a time on phones and tablets, an open two-page spread on wider screens. Pages turn with a paper curl (drag a corner, swipe, click a page, or use Previous and Next), and pressing a photo lifts it into a full-screen viewer. Each print is cut to its photo's shape, so nothing is cropped, and the book is sized by the screen width alone, so the page does not shift as the photos change.

The page curl comes from [`@gullabs/flipbook-core`](https://github.com/gul-labs/flipbook), a maintained fork of StPageFlip, licensed MPL-2.0. It is used unmodified; its source is at that link.

## Holiday Theme

Two seasons turn themselves on and off, every year, by each visitor's local date: Christmas (December 1 to 30) and New Year (December 31 to January 4). No deploy is needed. Their dates and wording are in `data/holiday/index.js`. To override the dates, set `mode` there to `'christmas'`, `'newYear'`, or `'off'` and deploy.

To preview a season at any time, add it to a page's address: `/?holiday=newYear`, `/?holiday=christmas`, or `/?holiday=off`. It lasts until the page is reloaded without it.

The pages are static, so the decorations are always in the HTML and the visitor's browser decides which to show (`lib/holiday.mjs`). New decorations need the `christmas:` or `new-year:` Tailwind variant, for example `hidden christmas:block`; client components can call `getCurrentHoliday()`.

At Christmas:

- **Every page** – a greeting strip above the navbar. Clicking it sends Santa across the screen.
- **Footer** – slow snow falls behind the text, and holds still for visitors who prefer reduced motion. The ducks behind the logo wear Santa hats.
- **Page titles** – a small drawing beside each one, set by the page's `holidayArt` and drawn in `Components/Holiday/HeaderArt.jsx`. The homepage title wears a Santa hat.
- **Homepage** – Santa and his reindeer also fly past on their own, once per page load.
- **Team page** – a string of lights, and each photo hangs in its card like an ornament.
- **Lab Artwork** – each piece is tied with a ribbon, and four interactive cards join them: cut a paper snowflake, doodle a name card, trim a tree, and make sticky-note window art. `holidayGrid` in `app/artwork/page.js` sets the order, and any piece it leaves out is hidden while the theme is on. Nothing a visitor makes is saved or sent anywhere.

At New Year:

- **Every page** – a greeting strip, and fireworks once per page load that end by spelling out the year. Clicking the greeting sets them off again.
- **Page titles** – each has a New Year drawing in place of its Christmas one.
- **Homepage** – the title wears a party hat.
- **Team page** – every photo wears a party hat.
- **Lab Artwork** – an interactive card launches fireworks over Toronto, wherever the visitor clicks. Every fifth one is a duck.
- **Footer** – confetti falls behind the text, in place of the snow. Clicking the logo drops the ball on a count of three, which lets out a burst of ducks in party hats with confetti from both sides.

Visitors who prefer reduced motion never see the automatic flight or fireworks. Clicking the greeting shows them a still Santa, or the year, instead.

## Updating Publications
Publication metadata can be synced from Semantic Scholar:

```bash
npm run sync:publications
```

### Venues and fields

The homepage's "Where our research appears" treemap groups papers by venue, or, with its toggle, by field (Computing Education, Human–Computer Interaction, and so on). The publications page filters by both, and by topic (below). A paper's venue is recognised from its proceedings or journal name (`venueAcronyms` in `lib/publications.mjs`), and each venue belongs to a field (`venueFields` in the same file).

New papers at venues already listed sort themselves. A paper at a venue that is not listed yet counts as **Other** until the venue is added, and the sync prints a warning naming it:

```
Warning: Venue "Journal of …" has no field, so it counts as Other. Add it to venueFields in lib/publications.mjs if it belongs to one.
```

Add the venue name exactly as the warning prints it to the right field in `venueFields`. A venue that really belongs in Other can be listed under `[OTHER_FIELD]`, which also stops the warning.

### Topics

The homepage chart's **Topic** view maps what the papers are about, and the publications page filters by the same topics. Both come from `lib/topics.mjs`: a paper belongs to a topic when its title or abstract matches the topic's pattern, so new papers sort themselves and one paper can have several topics. Records with no abstract are matched on the title alone.

- **Add or rename a topic** – edit `topics`, giving it one of the themes in `topicThemes`. The theme sets its colour on the map.
- **Fix one paper** – add its DOI to `topicOverrides` with the topics to `add` or `remove`.

Before running the sync, add `semanticScholarAuthorIds` to each director or current student who should act as a publication source in `data/members/index.js`. The team-group configuration marks those members with `publicationSource`; collaborator papers enter the archive only when they are coauthored with one of these source members.
Set `SEMANTIC_SCHOLAR_KEY` in your local environment if you have an API key; the script will still run without one, but Semantic Scholar may rate-limit unauthenticated requests.

### Local edits win

A paper already in `Papers/papers.json` is left exactly as it is. The sync only appends papers it has never seen, so corrections made by hand are safe to make directly in the JSON and survive every later run. Records are matched on DOI, then Semantic Scholar paper ID, then title — the title comparison ignores the year, so a paper that moves from preprint to proceedings is recognised as the same paper instead of returning as a duplicate.

When the API disagrees with a record we kept, the run prints a `KEPT LOCAL VERSION, UPSTREAM DIFFERS` section listing the fields. Take those changes with `--refresh`, which replaces every record with the API's version and discards all local edits — there is no per-paper override, so prefer editing the JSON by hand.

### Correcting a record

Semantic Scholar often has no venue for recent papers, which leaves them uncategorised on the homepage. Fix them on the record itself:

- **Published at a venue** – set `booktitle` (conferences) or `journal` (journals) to the venue name, and `ENTRYTYPE` to `inproceedings` or `article`. Do this for accepted papers too, as soon as the venue is known.
- **Preprint** – set `journal` to `ArXiv` (or another preprint server). It is counted under *To submit*.
- **Neither** – a record with no venue at all is counted under *Unlisted*, which is the signal that it still needs one of the above.

Venue names are matched to their acronyms by the rule list in `lib/publications.mjs`. A venue with no rule keeps its full proceedings title, so add a pattern there when a new conference shows up — otherwise a long title can reach the homepage treemap.

The sync keeps the website's existing JSON data contract:
- `Papers/papers.json` powers the publications list, search, filtering, and team pages.
- `Papers/Posters/poster_papers.json` powers poster detail citations.
- `Papers/Projects/*_papers.json` powers project publication lists.

Project and poster membership is intentionally configured by DOI, Semantic Scholar paper ID, or exact title in `Papers/semantic-scholar.config.json`. That keeps publication metadata automated while preserving curated website grouping.

Useful checks:

```bash
npm run sync:publications -- --dry-run
npm run sync:publications -- --from-file Papers/papers.json --dry-run
```

## Homepage Venue Treemap

The "Where our research appears" treemap on the homepage is derived from `Papers/papers.json` at build time, so it updates on its own whenever publications are synced — tile areas, ranking, colours, and the totals beside it all come from the same list as the headline publication count.

Two constants set how much it shows:

- `venueRamp` in `Components/Home/PublicationTreemap.jsx` caps how many venues can be named; everything else pools into *Other venues*. Its steps are a validated ordinal ramp (monotone lightness, a visible step between neighbours, and a label colour clearing 4.5:1 on each fill), and the light end already sits at the edge of what the card surface allows — adding a step means re-stepping the whole ramp, not appending one.
- `layouts` in the same file holds one squarified solve per breakpoint. A treemap is solved for a single aspect ratio and tile count, so phones name six venues and wider screens name eight; at phone width a 2.5% tile is about 44px across, too small to hold a label.
