# Apply SEO, GEO, AEO and SXO ideas to Smart AI OMR

These two images are guides about search strategy, not code to paste. No change can guarantee Google rank 1, but we can apply each "how to rank higher" tip that fits your site.

## What will change

1. **SEO – focused pages**
   - Pick a few clear search topics: "NEET OMR checker", "JEE OMR checker", "OMR sheet checker online", "negative marking calculator".
   - Check each with real search data, then give each topic one strong page with links between related pages.
   - Add a small "Last updated" date to guides so freshness is visible.

2. **AEO – direct answers**
   - Start each guide with a short 40–60 word answer to its main question.
   - Add "People also ask" style questions with short answers on the guide pages.
   - Add step-by-step "How to check your OMR sheet" structured data on the right guide.

3. **GEO / AIO – easy for AI tools to quote**
   - Add a clear facts section to the About page: what the app is, who made it, which exams it supports, that it is free.
   - Use headings, tables (for example, marking schemes for NEET, JEE Main, JEE Advanced) and plain, checkable facts only.
   - Add an `llms.txt` file that summarises the site for AI tools.

4. **SXO – visitors who stay and use it**
   - Clear "Check my OMR sheet free" button near the top of each guide.
   - Check mobile speed and fix anything slow.

## What you do outside the site
- Post helpful answers on Reddit, Quora and student forums, linking to your guides.
- Ask for indexing in Search Console after publishing.
- Add a new guide every few weeks.

## Technical details
- Static SPA: page tags via existing `SEO.tsx`; structured data JSON-LD per page (HowTo, Article, BreadcrumbList; no FAQPage).
- New `public/llms.txt`; sitemap updated for any new page.
- Facts come only from real app features; nothing invented.
