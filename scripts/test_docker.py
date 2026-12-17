from pathlib import Path
import unittest


class DockerLocal(unittest.TestCase):
    def test_pinned_stages(self):
        stages = [line for line in Path("Dockerfile").read_text().splitlines()
                  if line.startswith("FROM ")]
        self.assertEqual(len(stages), 2)
        for stage, image in zip(stages, ("node", "nginxinc/nginx-unprivileged")):
            self.assertRegex(stage, rf"^FROM {image}:\S+@sha256:[a-f0-9]{{64}}( |$)")

    def test_smoke_job(self):
        workflow = Path(".github/workflows/ci.yml").read_text()
        self.assertIn("bash scripts/docker-smoke.sh", workflow)

    def test_instructions(self):
        section = Path("README.md").read_text().split("## Run locally with Docker\n")[1]
        for phrase in ("docker compose up --build", "docker compose down",
                       "PORT=3000", "public/content/images/", "artworks.json"):
            self.assertIn(phrase, section.split("\n## ")[0])
