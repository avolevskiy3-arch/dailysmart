#!/usr/bin/env python3
"""Collect RSS item metadata into editorial_queue.json. Does not republish source articles."""
import json, os, re, hashlib
from datetime import datetime, timezone
from pathlib import Path
import feedparser

ROOT = Path(__file__).resolve().parents[1]
FEEDS = [
    ("NASA", "https://www.nasa.gov/rss/dyn/breaking_news.rss", "Interesting Facts"),
    ("Google AI Blog", "https://blog.google/technology/ai/rss/", "Technology"),
    ("Cloudflare Blog", "https://blog.cloudflare.com/rss/", "Technology"),
]
OUT = ROOT / "editorial_queue.json"
existing = json.loads(OUT.read_text()) if OUT.exists() else []
known = {x.get("id") for x in existing}
new_items = []
for source, url, category in FEEDS:
    feed = feedparser.parse(url)
    for entry in feed.entries[:15]:
        link = entry.get("link", "")
        title = re.sub(r"\s+", " ", entry.get("title", "")).strip()
        if not title or not link:
            continue
        uid = hashlib.sha1(link.encode()).hexdigest()[:12]
        if uid in known:
            continue
        summary = re.sub("<[^>]+>", " ", entry.get("summary", ""))
        summary = re.sub(r"\s+", " ", summary).strip()[:450]
        new_items.append({
            "id": uid, "title": title, "source": source, "sourceUrl": link,
            "category": category, "sourceSummary": summary,
            "collectedAt": datetime.now(timezone.utc).isoformat(),
            "status": "needs_editor_review",
            "editorNote": "Verify facts and context. Write an original article; do not copy the source text."
        })
        known.add(uid)
existing = new_items + existing
OUT.write_text(json.dumps(existing[:250], indent=2, ensure_ascii=False))
print(f"Added {len(new_items)} new items. Queue contains {min(len(existing),250)} items.")
