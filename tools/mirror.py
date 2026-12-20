#!/usr/bin/env python3
"""Mirror the deployed Shards game site (static files) into backup/original/shard-game/."""
import os, re, sys, json, hashlib, urllib.parse, urllib.request, time

BASE = "https://chriskingwebdev.gitlab.io"
SITE_ROOT = "/shard-game/"
ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "backup", "original"))
PREFIX = "shard-game"

visited = {}
queue = []
external = set()


def enqueue(url):
    url = urllib.parse.urljoin(BASE + SITE_ROOT, url)
    p = urllib.parse.urlparse(url)
    if p.netloc != "chriskingwebdev.gitlab.io":
        external.add(url)
        return
    if not p.path.startswith(SITE_ROOT):
        return
    clean = p._replace(query="", fragment="").geturl()
    if clean not in visited and clean not in queue:
        queue.append(clean)


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 mirror"})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read(), r.headers.get("Content-Type", ""), r.status
        except Exception as e:
            if attempt == 2:
                return None, str(e), 0
            time.sleep(1)


ATTR_RE = re.compile(r'''(src|href)\s*=\s*["']([^"']+)["']''', re.I)
CSS_URL_RE = re.compile(r'''url\(\s*["']?([^"')]+)["']?\s*\)''')
CSS_IMPORT_RE = re.compile(r'''@import\s+(?:url\()?\s*["']([^"']+)["']''')
JS_IMPORT_RE = re.compile(r'''(?:from\s*|import\s*\(\s*|import\s*)["'](\.{1,2}/[^"']+|/[^"']+)["']''')
JS_STRING_RE = re.compile(r'''["'`]((?:\.{0,2}/)?(?:shard-game/)?assets/[A-Za-z0-9_./@-]+(?:\?[^"'`]*)?)["'`]''')
NEWURL_RE = re.compile(r'''new URL\(\s*["']([^"']+)["']\s*,\s*import\.meta\.url\s*\)''')

ext_patterns = {
    "js": re.compile(r"^<script|javascript", re.I),
}


def handle(url, data, ctype):
    p = urllib.parse.urlparse(url)
    path = p.path
    rel = path[len(SITE_ROOT):]
    if rel == "" or rel.endswith("/"):
        rel += "index.html"
    dest = os.path.join(ROOT_DIR, PREFIX, rel.replace("/", os.sep))
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    with open(dest, "wb") as f:
        f.write(data)
    visited[url] = {"size": len(data), "md5": hashlib.md5(data).hexdigest(), "ctype": ctype, "file": os.path.relpath(dest, ROOT_DIR)}
    lower = rel.lower()
    text = None
    if lower.endswith((".html", ".htm")):
        text = data.decode("utf-8", "replace")
        for attr, val in ATTR_RE.findall(text):
            v = val.strip()
            if v.startswith(("data:", "javascript:", "mailto:", "#")):
                continue
            enqueue(urllib.parse.urljoin(url, v))
        for m in CSS_URL_RE.findall(text):
            enqueue(urllib.parse.urljoin(url, m))
        for m in JS_IMPORT_RE.findall(text):
            enqueue(urllib.parse.urljoin(url, m))
        for m in re.findall(r'<script[^>]+src=["\']([^"\']+)["\']', text, re.I):
            enqueue(urllib.parse.urljoin(url, m))
    elif lower.endswith((".js", ".mjs")):
        text = data.decode("utf-8", "replace")
        for m in JS_IMPORT_RE.findall(text):
            enqueue(urllib.parse.urljoin(url, m))
        for m in JS_STRING_RE.findall(text):
            if m.startswith("assets/"):
                m = "./" + m
            enqueue(urllib.parse.urljoin(url, m))
        for m in NEWURL_RE.findall(text):
            enqueue(urllib.parse.urljoin(url, m))
    elif lower.endswith(".css"):
        text = data.decode("utf-8", "replace")
        for m in CSS_URL_RE.findall(text):
            if m.startswith("data:"):
                continue
            enqueue(urllib.parse.urljoin(url, m))
        for m in CSS_IMPORT_RE.findall(text):
            enqueue(urllib.parse.urljoin(url, m))


def main():
    seeds = [SITE_ROOT, SITE_ROOT + "simulator/index.html", SITE_ROOT + "shape-sandbox/index.html",
             SITE_ROOT + "moon-sandbox/index.html", SITE_ROOT + "storybook/index.html",
             SITE_ROOT + "prototype.html"]
    for s in seeds:
        enqueue(s)
    while queue:
        url = queue.pop(0)
        if url in visited:
            continue
        data, ctype, status = fetch(url)
        if data is None:
            print("FAIL", status, url, ctype)
            visited[url] = {"error": str(ctype)}
            continue
        handle(url, data, ctype)
        print(f"OK {len(data):>8} {url}")
    with open(os.path.join(os.path.dirname(ROOT_DIR), "mirror-manifest.json"), "w", encoding="utf-8") as f:
        json.dump({"files": visited, "external": sorted(external)}, f, indent=2, ensure_ascii=False)
    print(f"\nTotal: {len(visited)} files, {sum(v.get('size',0) for v in visited.values())} bytes")
    print("External:", *sorted(external), sep="\n  ")


if __name__ == "__main__":
    main()
