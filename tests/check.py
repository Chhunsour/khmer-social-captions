"""Check the portable bundle and its cited comparison sample. No network required."""
import csv
import re
import unittest
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills" / "khmer-social-captions"
REFS = SKILL / "references"


class BundleChecks(unittest.TestCase):
    def test_every_local_link_resolves_inside_its_bundle(self):
        for doc in [ROOT / "README.md", *SKILL.rglob("*.md")]:
            base = ROOT if doc.parent == ROOT else SKILL
            for link in re.findall(r"\]\(([^)]+)\)", doc.read_text(encoding="utf-8")):
                if urlparse(link).scheme:
                    self.assertEqual(urlparse(link).scheme, "https")
                    continue
                target = (doc.parent / link.split("#")[0]).resolve()
                self.assertIn(base, target.parents, link)
                self.assertTrue(target.exists(), link)

    def test_comparison_sample(self):
        with (REFS / "matched-posts.csv").open(encoding="utf-8", newline="") as stream:
            rows = list(csv.DictReader(stream))
        self.assertEqual(len(rows), 16)
        for field, domain in [("instagram", "www.instagram.com"), ("tiktok", "www.tiktok.com"),
                              ("facebook_opening_also_seen", "www.facebook.com")]:
            links = [r[field] for r in rows if r[field]]
            self.assertEqual(len(links), 3 if field.startswith("facebook") else 16)
            self.assertEqual(len(set(links)), len(links))
            for link in links:
                self.assertEqual(urlparse(link).netloc, domain)
                self.assertEqual(urlparse(link).scheme, "https")
                self.assertFalse(urlparse(link).query)
        for row in rows:
            self.assertFalse(None in row or None in row.values())
            self.assertTrue(row["writing_move"].strip())
        for field, total in [("instagram_http_url", 15), ("tiktok_http_url", 1)]:
            self.assertEqual({r[field] for r in rows}, {"yes", "no"})
            self.assertEqual(sum(r[field] == "yes" for r in rows), total)

    def test_text_integrity(self):
        for path in [*ROOT.rglob("*.md"), *SKILL.rglob("*.yaml"), *SKILL.rglob("*.csv")]:
            text = path.read_text(encoding="utf-8")
            self.assertNotRegex(text, r"[\ufffd\u25cc\u0e00-\u0e7f]", str(path))
            self.assertNotRegex(text, r"\u17d2(?![\u1780-\u17a2])", str(path))


if __name__ == "__main__":
    unittest.main()
