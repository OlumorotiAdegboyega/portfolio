# Moroti Adegboyega’s portfolio

A buildless, seven-page website for GitHub Pages. Edit the HTML directly. The site uses one shared stylesheet, self-hosted fonts and no JavaScript or external runtime dependencies.

## Local review and maintenance

1. From this directory, run `python3 -m http.server 8000` and open `http://localhost:8000/`.
2. Edit the corresponding page’s `index.html`. Navigation and the footer are repeated in the seven pages so they work without a build. Apply shared navigation edits to all seven.
3. Update `assets/site.css` for shared design changes. Keep photo exports in `assets/photos/`. Add descriptive alt text, intrinsic dimensions and the required credit. Use responsive WebP variants for large photos and lazy-load photos below the fold.
4. Keep the web CV in `cv/index.html`. Update the download at `assets/documents/Moroti-Adegboyega-CV.pdf` when the web CV changes. The web CV also includes print styles for printing or saving an updated PDF.
5. Add original publications and event listings to the relevant page. Date impact figures and name their source. Distinguish controlled prototype results from field validation.
6. Review on a narrow and wide screen, follow internal and newly added external links, and check the PDF before proposing changes.

## Deployment

The existing public site is https://olumorotiadegboyega.github.io/portfolio/. Merge the redesign only after review and verify the resulting Pages deployment. The redesign uses relative asset and page links, so it works under the existing project subdirectory with no workflow or custom domain. The original portrait path is retained. The original template and its assets are recoverable from Git history.

## Search and sharing

Each page has its own title, description, canonical URL and Open Graph metadata. Home and About share the same Schema.org Person identifier and use both names in the profile metadata. The `sameAs` references point to LinkedIn, Instagram, YouTube, GitHub and the Stockholm Water Foundation profile. The footer links to the social profiles on every page and labels the YouTube channel as WIP. Media and Speaking lists coverage and institutional sources as ordinary HTML links. The sitemap contains the seven canonical portfolio pages. Third-party profiles and coverage belong in page links and, for profiles identifying the same person, in `sameAs`.

After the approved release, submit the project’s `sitemap.xml` in the matching Google Search Console property and inspect the Home and About URLs. Robots policies are fetched from the origin root. GitHub serves this repository’s `robots.txt` under `/portfolio/`, so use the sitemap’s direct URL for submission and configure root robots directives only if you control the root site. If the public URL changes later, update the canonical, Open Graph, structured data and sitemap URLs together. The review copy uses a noindex directive.

## Sources, photos and remaining review items

- The existing portfolio supplies the portrait. The author's Ecoferroquatics Mk-1 repository supplies the test-pool photo and drum diagram.
- The supplied media folder provides the images from the Canada-Wide Science Fair, the Ingenious+ award, the ferrofluid test, a TecNurtur workshop and a Stockholm presentation. Credits appear alongside the photographs where required. The Stockholm presentation photograph is credited to Jonas Borg – Stockholm Water Foundation, and the workshop photograph to TecNurtur.org.
- The Stockholm ceremony photo is credited to Jonas Borg – Stockholm Water Foundation. The Ottawa roundtable photo is credited to UNU-INWEH, via Shad Canada. The site owner confirmed permission to use both. Other useful additions include photographs from the Memorial University placement and Tech For Community hackathon.
- Media coverage is in `media/index.html`. Add or remove each mark in both banner lists so the loop stays seamless. The visible list names each outlet for assistive technology. The second list is decorative. Outlet logos in `assets/press/` identify their published coverage. Environmental Science & Engineering Magazine uses a text label.
- Memorial University placement details, the Canada Water Forum remarks and the proposed CACTI structure use first-person project information. The faculty profile and provincial statement provide institutional context. Add direct confirmation or public records when available.
- The TecNurtur metrics are the figures Shad Canada published in November 2026. Hackathon attendance totals and other recent awards can be added when the public impact report or official award listings are available.
