
import json
import re
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from email.utils import parsedate_to_datetime
from html import unescape

SOURCES = {
    "Transfermarkt": "https://www.transfermarkt.co.uk/rss/news",
    "BBC Sport": "https://feeds.bbci.co.uk/sport/football/rss.xml",
    "The Guardian": "https://www.theguardian.com/football/transfer-window/rss",
    "Get French Football News": "https://www.getfootballnewsfrance.com/feed/",
}

def clean(value):
    value = re.sub(r"<[^>]+>", " ", value or "")
    return re.sub(r"\s+", " ", unescape(value)).strip()

def collect(name, url):
    req = urllib.request.Request(
        url, headers={"User-Agent": "MercatoLive/1.0"}
    )
    with urllib.request.urlopen(req, timeout=25) as response:
        root = ET.fromstring(response.read(5000000))

    articles = []
    for node in root.iter():
        if node.tag.split("}")[-1].lower() not in ("item", "entry"):
            continue

        def get(*keys):
            for child in node.iter():
                if child.tag.split("}")[-1].lower() in keys:
                    value = " ".join(child.itertext()).strip()
                    if value:
                        return value
            return ""

        title = clean(get("title"))
        link = get("link")
        if not link:
            for child in node:
                if child.tag.split("}")[-1].lower() == "link":
                    link = child.attrib.get("href", "")
                    break

        summary = clean(get("description", "summary", "content"))
        if not title or not link:
            continue
        if not re.search(
            r"transfer|transfert|mercato|signing|joins|loan|offre|"
            r"negotiat|négoci|rumou?r|official|officiel|confirmed",
            title + " " + summary, re.I
        ):
            continue

        date = get("pubdate", "published", "updated")
        try:
            date = parsedate_to_datetime(date).isoformat()
        except Exception:
            date = date or ""

        articles.append({
            "id": link,
            "title": title,
            "summary": summary[:2200],
            "link": link,
            "pubDate": date,
            "source": name,
            "status": "À vérifier",
            "verified": False
        })
    return articles

def main():
    items = {}
    sources = []
    for name, url in SOURCES.items():
        try:
            found = collect(name, url)
            sources.append({"source": name, "ok": True, "count": len(found)})
            for item in found:
                items.setdefault(item["link"], item)
        except Exception as error:
            print(name, ":", error)
            sources.append({"source": name, "ok": False})

    ordered = sorted(
        items.values(),
        key=lambda x: x["pubDate"],
        reverse=True
    )[:250]

    Path("data").mkdir(exist_ok=True)
    Path("data/news.json").write_text(
        json.dumps({
            "generatedAt": datetime.now(timezone.utc).isoformat(),
            "collectionIntervalMinutes": 15,
            "sources": sources,
            "items": ordered
        }, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8"
    )
    print("Articles collectés :", len(ordered))

if __name__ == "__main__":
    main()
