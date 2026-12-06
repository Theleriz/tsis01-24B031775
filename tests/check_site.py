"""Static checks for the website in src/ (used in T6 as automated tests).

Run from the repository root:  python tests/check_site.py
Exit code 0 = all checks passed.
"""
import pathlib
import re
import sys
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
LANGS = ["kk", "ru"]
SECTIONS = ["intro", "education", "subjects", "activities", "projects", "plans", "contact", "privacy"]
TEXT_SUFFIXES = {".html", ".css", ".js", ".svg", ".htaccess"}

failures = []


def check(condition, message):
    print(("PASS  " if condition else "FAIL  ") + message)
    if not condition:
        failures.append(message)


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.keys = set()
        self.testids = set()
        self.sections = []
        self.meta_charset = None
        self.viewport = False
        self.imgs_without_alt = 0
        self.in_title = False
        self.title = ""
        self.html_lang = None
        self.links = []
        self.ids = set()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html":
            self.html_lang = a.get("lang")
        if "id" in a:
            self.ids.add(a["id"])
        if "data-i18n" in a:
            self.keys.add(a["data-i18n"])
        if "data-i18n-attr" in a:
            for part in a["data-i18n-attr"].split(";"):
                if ":" in part:
                    self.keys.add(part.split(":", 1)[1].strip())
        if "data-testid" in a:
            self.testids.add(a["data-testid"])
        if "data-section" in a:
            self.sections.append(a["data-section"])
        if tag == "meta" and "charset" in a:
            self.meta_charset = a["charset"].lower()
        if tag == "meta" and a.get("name") == "viewport":
            self.viewport = "width=device-width" in (a.get("content") or "")
        if tag == "img" and "alt" not in a:
            self.imgs_without_alt += 1
        if tag == "title":
            self.in_title = True
        for attr in ("href", "src"):
            if attr in a:
                self.links.append(a[attr])

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data


def dictionary_keys(path):
    text = path.read_text(encoding="utf-8")
    return set(re.findall(r"^\s*'([^']+)'\s*:", text, flags=re.M))


# 1. Encoding: every text file is UTF-8 without BOM
for path in sorted(SRC.rglob("*")):
    if path.is_file() and (path.suffix in TEXT_SUFFIXES or path.name == ".htaccess"):
        raw = path.read_bytes()
        try:
            raw.decode("utf-8")
            ok = not raw.startswith(b"\xef\xbb\xbf")
        except UnicodeDecodeError:
            ok = False
        check(ok, f"UTF-8 without BOM: {path.relative_to(ROOT)}")

# 2. Page structure and required markers
page = PageParser()
page.feed((SRC / "index.html").read_text(encoding="utf-8"))
check(page.meta_charset == "utf-8", 'index.html has <meta charset="utf-8">')
check(page.viewport, "index.html has a viewport meta tag")
check(len(page.title.strip()) > 10, "index.html has a meaningful <title>")
check(page.html_lang == "en", "index.html declares <html lang> (default en)")
for lang in ["kk", "ru", "en"]:
    check(f"lang-{lang}" in page.testids, f'language button data-testid="lang-{lang}" exists')
check("menu" in page.testids, 'menu button data-testid="menu" exists')
for name in SECTIONS:
    check(page.sections.count(name) == 1, f'exactly one data-section="{name}"')
check(page.imgs_without_alt == 0, "every <img> has an alt attribute")

# 3. Links: no insecure assets, in-page anchors point to existing ids, local files exist
insecure = [link for link in page.links if link.startswith("http://")]
check(not insecure, f"no http:// links or assets in index.html {insecure if insecure else ''}")
for link in page.links:
    if link.startswith("#") and len(link) > 1:
        check(link[1:] in page.ids, f"anchor {link} has a target")
    elif not re.match(r"^(https:|mailto:|#)", link):
        # Asset links carry a version string (?v=N) so that browsers fetch new files after an upload.
        path = link.split("?", 1)[0]
        check((SRC / path).exists(), f"local file exists: {path}")
for path in SRC.rglob("*"):
    if path.is_file() and path.suffix in {".html", ".css", ".js"}:
        text = path.read_text(encoding="utf-8")
        check("http://" not in text, f"no http:// in {path.relative_to(ROOT)}")

# 4. Translations: every key used in the page exists in every dictionary and vice versa
for lang in LANGS:
    keys = dictionary_keys(SRC / "locales" / f"{lang}.js")
    missing = sorted(page.keys - keys)
    extra = sorted(keys - page.keys)
    check(not missing, f"{lang}: no missing translation keys {missing if missing else ''}")
    check(not extra, f"{lang}: no unused translation keys {extra if extra else ''}")

# 5. 404 page
nf = PageParser()
nf.feed((SRC / "404.html").read_text(encoding="utf-8"))
check(nf.meta_charset == "utf-8" and nf.viewport and nf.title.strip(), "404.html has charset, viewport and title")
check("ErrorDocument 404 /404.html" in (SRC / ".htaccess").read_text(encoding="utf-8"), ".htaccess routes 404 to 404.html")

print()
print(f"{len(failures)} failure(s)")
sys.exit(1 if failures else 0)
