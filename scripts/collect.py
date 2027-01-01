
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
            "source": name
        })
    return articles

def main():
    path = Path("data/news.json")
    previous = {}

    if path.exists():
        try:
            old_data = json.loads(path.read_text(encoding="utf-8"))
            old_items = old_data if isinstance(old_data, list) else old_data.get("items", [])
            previous = {
                item.get("link") or item.get("url"): item
                for item in old_items
                if item.get("link") or item.get("url")
            }
        except Exception as error:
            print("Anciennes données illisibles :", error)

    items = {}
    sources = []

    for name, url in SOURCES.items():
        try:
            found = collect(name, url)
            sources.append({
                "source": name,
                "ok": True,
                "count": len(found)
            })

            for item in found:
                old = previous.get(item["link"], {})
                item["status"] = old.get("status", "À vérifier")
                item["verified"] = old.get("verified", False)
                item["approved"] = old.get("approved", False)
                item["rejected"] = old.get("rejected", False)
                items.setdefault(item["link"], item)

        except Exception as error:
            print(name, ":", error)
            sources.append({"source": name, "ok": False})

    ordered = sorted(
        items.values(),
        key=lambda x: x["pubDate"],
        reverse=True
    )[:250]

    path.parent.mkdir(exist_ok=True)
    path.write_text(
        json.dumps({
            "generatedAt": datetime.now(timezone.utc).isoformat(),
            "collectionIntervalMinutes": 15,
            "sources": sources,
            "items": ordered
        }, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8"
    )

    print("Articles collectés :", len(ordered))
    print("Validations conservées :", sum(1 for x in ordered if x["verified"]))

if __name__ == "__main__":
    main()

