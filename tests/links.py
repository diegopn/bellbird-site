"""Check links and fragment targets in a generated Jekyll site."""

import json
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.duplicates = set()
        self.links = []
        self.sections = None
        self.languages = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            if attrs["id"] in self.ids:
                self.duplicates.add(attrs["id"])
            self.ids.add(attrs["id"])
        if tag in ("a", "use") and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag in ("img", "script") and attrs.get("src"):
            self.links.append(attrs["src"])
        if tag == "link" and attrs.get("rel") in ("stylesheet", "icon"):
            self.links.append(attrs["href"])
        if "data-current-sections" in attrs:
            self.sections = json.loads(attrs["data-current-sections"])
        if "data-section-anchors" in attrs:
            self.languages.append((attrs["href"], json.loads(attrs["data-section-anchors"])))


root = Path(sys.argv[1] if len(sys.argv) > 1 else "_site")
base = sys.argv[2].rstrip("/") if len(sys.argv) > 2 else "/bellbird-site"
origin = "https://example.test"
pages = {}
errors = []

for file in root.rglob("*.html"):
    path = "/" + file.relative_to(root).as_posix()
    page = Page()
    page.feed(file.read_text(encoding="utf-8"))
    pages[path] = page
    if page.duplicates:
        errors.append(f"{path}: duplicate IDs {sorted(page.duplicates)}")

if not pages:
    sys.exit(f"No HTML files found in {root}")


def target_page(source, href):
    url = urlsplit(urljoin(origin + base + source, href))
    if url.scheme not in ("http", "https") or url.netloc != "example.test":
        return None, ""
    path = unquote(url.path)
    if not (path == base or path.startswith(base + "/")):
        errors.append(f"{source}: path outside site: {href}")
        return None, ""
    path = path[len(base):] or "/"
    if path.endswith("/"):
        path += "index.html"
    return path, unquote(url.fragment)


for path, page in pages.items():
    for href in page.links:
        target, fragment = target_page(path, href)
        if target is None:
            continue
        if not (root / target.lstrip("/")).is_file():
            errors.append(f"{path}: missing file for {href}")
        elif fragment and (target not in pages or fragment not in pages[target].ids):
            errors.append(f"{path}: missing anchor for {href}")

    if page.sections is not None:
        for anchor in page.sections.values():
            if not anchor.startswith("#") or anchor[1:] not in page.ids:
                errors.append(f"{path}: invalid section {anchor}")
        for href, anchors in page.languages:
            target, _ = target_page(path, href)
            if set(anchors) != set(page.sections):
                errors.append(f"{path}: inconsistent sections for {href}")
            for anchor in anchors.values():
                if target not in pages or not anchor.startswith("#") or anchor[1:] not in pages[target].ids:
                    errors.append(f"{path}: missing translated anchor {href}{anchor}")

if errors:
    sys.exit("\n".join(errors))
print(f"Links and anchors checked in {len(pages)} pages.")
