# Immune Aging Series 2027

Static website for two dinner symposia on immune aging, inflammation and immune restoration. No build step or dependencies.

## Proposed dates and confirmed arrangements

| Evening | Theme | Proposed date |
|---|---|---|
| Night I | Inflammaging | Thursday, April 1, 2027 |
| Night II | Rejuvenating the Immune System | Thursday, April 8, 2027 |

Tool building and measurement run through both evenings, including single-cell and spatial methods, biomarkers, functional assays, patient selection and trial design.

All dates may change. The venue is not confirmed. The site uses "Boston area" until the venue is fixed.

Approximately 100 attendees per evening. Admission and dinner are free. The existing detailed evening schedule is retained. Talks are to be recorded and published; dinner discussions follow the Chatham House Rule, as directed by the organizers. These arrangements may be revised.

Night I speakers are Paul Ridker (keynote), Ruchira Glaser, Kristen Fortney and Vishwa Deep Dixit. Night II speakers are Joe Arron (keynote), David Scadden and Debattama Sen. The Speakers page includes all seven headshots and biographies. Confirmed sponsors are TIME Initiative and Aoki Foundation.

The application will be hosted on Luma; its URL is not yet available. The site explains this and links to info@aging-initiative.org for attendance and partnership inquiries instead of providing an inactive application button.

## Files

- index.html: landing page, trial figure, program, discussion questions, schedule, attendance and partners.
- why-now.html: scientific rationale and 16 numbered source entries.
- speakers.html: confirmed speakers grouped by night, with hover, keyboard and tap access to biographies.
- assets/: shared navigation styles, speaker styles and interaction, and locally hosted headshots.
- SPEAKER-SOURCES.md: biography and image provenance, including the supplied materials.
- CNAME: existing custom domain, preserved unchanged.

Scientific content was reviewed on November 29, 2026 against primary trial publications, study registrations, congress results and current sponsor reports. Scientific publications and sponsor forecasts are distinguished in the copy.

## Main content changes

- Replaced pre-AHA ZEUS language and its outdated results citation with the November 7, 2026 NEJM publication.
- Specified the studied population, primary endpoint result and serious-infection findings.
- Added the null CLEAR colchicine trial alongside positive colchicine trials.
- Clarified that the forest plot contains different populations and composite endpoints. CANTOS displays the 150 mg dose; CIRT displays its final expanded composite endpoint.
- Updated the HERMES and ATHENA wording to match Novo Nordisk's November report, and identified readout dates as forecasts.
- Updated pacibekitug and QUELL-CV using November 2026 company materials.
- Restored the TET2 subgroup confidence interval and nonsignificant interaction test.
- Distinguished functional restoration in mice from efficacy and safety in older humans.
- Described thymectomy findings as observational and subject to residual confounding.
- Distinguished risk prediction, target engagement and surrogate-endpoint validation.
- Removed unsupported fixed trial-size claims, forced marker-versus-target choices and speculative explanations presented as conclusions.
- Removed financing and valuation anecdotes that did not establish scientific validity.
- Announced two proposed dates across both pages, with tool building and measurement integrated into both evenings.
- Fixed inherited mobile table minimum-width and grid sizing issues on both pages.
- Removed unsupported fixed sponsorship seat allocations; partnership details can be discussed with organizers.
- Added functioning attendance and partnership contact links.

The public-source version retrieved from emehra1/immune-aging-series was the starting point; inaccessible local uncommitted changes were not inspected.

## Sponsor logos

Official image files have not been supplied, so sponsor names remain as text. Replace each span in the marks section with an image using the official supplied asset and descriptive alt text. The sponsor-logo CSS class is included for this purpose. Keep an accessible text label and use official artwork.

## Visual system

The existing black, bone and gold visual system, responsive layouts, reduced-motion handling and inline canvas animation are preserved. The animated rings are a conceptual illustration inspired by clonal expansion. They are not experimental data or a quantitative model of immune aging.

## Local preview

Run python3 -m http.server 8000 in this folder, then open http://localhost:8000.

## Before publication

Replace the attendance contact link with the finalized Luma application URL when available. Update the venue and any changed dates or event arrangements. Recheck pending HERMES, ATHENA, ARTEMIS, pacibekitug, TECTONIC and QUELL-CV descriptions against their current primary sources before publication and before the April 2027 events. Keep the scientific review date accurate.

Publishing is not part of this update. CNAME remains immuneagingseries.org. For an existing GitHub Pages deployment, replace index.html and why-now.html at the repository root, retaining CNAME.


## Speaker updates (December 4, 2026)

Sen, Fortney and Dixit biographies and portraits were supplied for the series. Only whitespace and punctuation were normalized; line-wrap backslashes were removed. Ridker and Scadden biographies were summarized from official institutional profiles. See SPEAKER-SOURCES.md for provenance.

On desktop with a mouse, hover or focus a portrait to reveal its biography; click to keep it open. Close with the close button, Escape or an outside click. Long biographies scroll inside the panel. On touch screens and smaller displays, tap a portrait to expand its full biography below the card. Native details disclosures preserve click, tap and keyboard access when JavaScript is unavailable.

To update a speaker, edit that speaker’s article in speakers.html and replace the corresponding image in assets/speakers/. No build step is required. Publish the new speakers.html page and the assets directory alongside both existing pages.
