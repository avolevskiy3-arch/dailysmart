# DailySmart — starter website + editorial automation

This is a lightweight static magazine starter. It includes a responsive English-language homepage, category filters, sample editorial stories, a story template, basic policy pages, and an RSS collector that builds an **editorial idea queue**.

## Important publishing rule

The RSS workflow **does not copy or automatically publish news stories**. It stores source title, URL and a short feed excerpt in `editorial_queue.json` for a human editor to review. Write an original, fact-checked article and add it to `articles.json` before it appears publicly. This avoids turning the site into a low-value content scraper and reduces copyright and accuracy risks.

## Run locally

Requires Python 3 and a local static server.

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

To collect RSS ideas locally:

```bash
pip install -r requirements.txt
python scripts/collect_rss.py
```

## Deploy free (Cloudflare Pages)

1. Create a GitHub repository and upload the contents of this folder.
2. In Cloudflare, open Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository.
4. Framework preset: None. Build command: leave empty. Build output directory: `/` (or `.` if the UI requests a relative directory).
5. Deploy. Connect a custom domain only after checking availability and price.

This is a plain static site: no build step, database or server is required.

## Enable the scheduled RSS collector

The workflow `.github/workflows/collect.yml` runs twice daily (UTC). In GitHub, enable Actions for the repository. It will update `editorial_queue.json` and commit new ideas. GitHub scheduled workflows can be delayed; do not treat them as an exact-time publishing guarantee.

## Add a story

Add an object to `articles.json`:

```json
{
  "id": "unique-slug",
  "title": "A useful, specific headline",
  "category": "Technology",
  "date": "2026-12-07",
  "readTime": "4 min read",
  "excerpt": "A short original summary.",
  "image": "",
  "body": ["Original paragraph one.", "Original paragraph two."],
  "sourceName": "Source name",
  "sourceUrl": "https://example.com/original-source",
  "disclosure": ""
}
```

Allowed categories: `Technology`, `Life Hacks`, `Money`, `Travel`, `Interesting Facts`, `Productivity`.

## Suggested editorial cadence

Start with 3–5 reviewed stories per day, not 5–10 automatically generated posts. Increase only when you can verify originality, facts, usefulness, image rights and source links. For breaking news, use a clear date/time and link to primary sources.

## Before monetisation

- Apply to affiliate programmes individually; acceptance is not guaranteed.
- Add a clear affiliate disclosure near affiliate links.
- Add analytics and advertising only after updating the privacy/cookie disclosures and implementing consent where required.
- Ad network approval and revenue are not guaranteed.
- Check image licences. Use original, licensed or properly attributed imagery; do not hotlink random images from search results.
- Replace `hello@example.com` with a working contact address.
- Have the privacy, cookie, affiliate and publisher disclosures reviewed for the countries you target.

## Budget

The code, RSS collector and static hosting can start at €0. The main likely cash expense is a custom domain (price varies by registrar and renewal). Optional AI API usage, paid imagery, newsletter software and premium automation are excluded from the starter budget.
