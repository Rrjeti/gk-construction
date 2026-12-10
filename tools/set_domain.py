#!/usr/bin/env python3
"""
Switch the website to its real domain in one step.

    python3 tools/set_domain.py www.gkconstruction.com

What it does:
  * finds the current website address (the canonical URL in index.html)
  * replaces it with https://<your domain> in index.html, robots.txt,
    sitemap.xml and llms.txt (canonical, social cards, structured data, sitemap)
  * writes the CNAME file GitHub Pages needs for a custom domain

Run it, commit, push. Then set the same domain in GitHub:
Settings -> Pages -> Custom domain, and tick "Enforce HTTPS".
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILES = ["index.html", "robots.txt", "sitemap.xml", "llms.txt"]


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit("Usage: python3 tools/set_domain.py www.yourdomain.com")
    domain = sys.argv[1].strip().lower()
    domain = re.sub(r"^https?://", "", domain).strip("/")
    if not re.fullmatch(r"[a-z0-9-]+(\.[a-z0-9-]+)+", domain):
        sys.exit(f"'{domain}' doesn't look like a domain name, e.g. www.gkconstruction.com")

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    m = re.search(r'<link rel="canonical" href="([^"]+?)/?">', html)
    if not m:
        sys.exit("Couldn't find the canonical link in index.html.")
    old = m.group(1).rstrip("/")
    new = f"https://{domain}"
    if old == new:
        print(f"Already set to {new}")
    else:
        for name in FILES:
            path = ROOT / name
            text = path.read_text(encoding="utf-8")
            count = text.count(old)
            path.write_text(text.replace(old, new), encoding="utf-8")
            print(f"  {name}: {count} replaced")
    (ROOT / "CNAME").write_text(domain + "\n", encoding="utf-8")
    print(f"  CNAME: {domain}")
    print(f"\nDone: {old}  ->  {new}")


if __name__ == "__main__":
    main()
