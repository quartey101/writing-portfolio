# Project memory

## Product intent & audience

- Student final writing portfolio blog ("Margin Notes") by Benjamin Quartey: three portfolio entries plus a Writer's Video (3–5 min reflection), publicly accessible via link for instructor grading and peer testing.
- Site scope trimmed to three pages: Home, Entries, Writer's Video. Guestbook and About were removed at the user's request (peer feedback via guestbook no longer needed).
- Entries (real final content):
  - Entry #1 — "Women, Desire, and the Possibility of Change" (comparative analysis of Chekhov and Gilman)
  - Entry #2 — "Women, Fear, and Identity in 'The Husband Stitch'" (Carmen Maria Machado analysis)
  - Entry #3 — "Transformations Through My Life" (personal narrative on imposter syndrome; title updated per user request, corrected spelling from "Tansformations")
- Each entry keeps its works cited at the end and a short summary on its home card.

## Brand personality & voice

- Warm, literary, personal student-authentic tone; polished but prioritizes the writing itself.

## Visual design & UX direction

- Warm candlelit/reading-nook aesthetic; serif typography; hero image of candlelit reading.
- Entry cards with summaries; dedicated entry pages with cover art and reading time.
- Navigation must let a reader find all three entries and the video quickly (assignment requirement).

## Decisions, constraints & rationale

- Entry #3 title updated in DB to "Transformations Through My Life"; assistant corrected the user's typo ("Tansformations") and flagged it for confirmation.

## Open questions & assumptions

- Writer's Video is live: YouTube link https://youtu.be/XmDeK7rfOXs set in src/lib/site.ts (writerVideoUrl).
- Confirm the user accepts the corrected spelling "Transformations" rather than their literal "Tansformations".
- Peer pre-submission link testing still recommended (assignment requirement), but no guestbook mechanism for it now.
- Verify formatting of entry content survived the document-to-web conversion.