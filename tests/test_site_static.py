from __future__ import annotations

import json
import importlib.util
import re
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"


class StaticSiteTests(unittest.TestCase):
    def test_scripts_are_local_and_present(self) -> None:
        html = (SITE / "index.html").read_text(encoding="utf-8")
        sources = re.findall(r'<script\s+src="([^"]+)"', html)
        self.assertTrue(sources)
        self.assertTrue(all(not source.startswith(("http://", "https://")) for source in sources))
        for source in sources:
            self.assertTrue(self.resolve_site_asset(source).is_file(), source)

    @staticmethod
    def resolve_site_asset(source: str) -> Path:
        """Resolve a script source against the site root, then the public dir."""
        candidate = source.lstrip("/\\")
        for base in (SITE, SITE / "public"):
            path = base / candidate
            if path.is_file():
                return path
        return SITE / candidate

    def test_markdown_is_sanitized_and_paths_are_encoded(self) -> None:
        reader = (SITE / "src" / "components" / "library" / "ReaderPanel.vue").read_text(encoding="utf-8")
        repo_lib = (SITE / "src" / "lib" / "repo.ts").read_text(encoding="utf-8")
        store = (SITE / "src" / "stores" / "library.ts").read_text(encoding="utf-8")
        self.assertIn("DOMPurify.sanitize", reader)
        self.assertIn("path.split('/').map(encodeURIComponent)", repo_lib)
        self.assertIn("decodeURIComponent(window.location.hash.slice(1))", store)

    def test_bundle_has_no_volatile_timestamp(self) -> None:
        sys.path.insert(0, str(ROOT / "scripts"))
        spec = importlib.util.spec_from_file_location("build_site_static_test", ROOT / "scripts" / "build-site.py")
        assert spec and spec.loader
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        bundle = module.render_bundle(module.build(ROOT))
        payload = json.loads(bundle.removeprefix("window.__SKILLS__ = ").removesuffix(";\n"))
        self.assertNotIn("generatedAt", payload)
        self.assertEqual(1, payload["schemaVersion"])
        skills = [skill for category in payload["categories"] for skill in category["skills"]]
        self.assertTrue(skills)
        self.assertTrue(all(skill["title"] for skill in skills))
        self.assertTrue(all("createdAt" in skill and "updatedAt" in skill for skill in skills))


if __name__ == "__main__":
    unittest.main()
