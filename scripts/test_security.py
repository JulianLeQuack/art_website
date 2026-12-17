from pathlib import Path
import unittest


class SecurityPolicy(unittest.TestCase):
    def test_scans(self):
        workflow = Path(".github/workflows/security.yml").read_text()
        for setting in ("pull_request:", "push:", "cron:", "fetch-depth: 0",
                        "gitleaks git", "--log-opts=--all", "--old=", "--new=",
                        "fail-on-severity: moderate", "languages: javascript-typescript",
                        "build-mode: none", "queries: security-extended"):
            self.assertIn(setting, workflow)

    def test_updates(self):
        updates = Path(".github/dependabot.yml").read_text()
        for ecosystem in ("npm", "github-actions", "docker"):
            self.assertIn(f"package-ecosystem: {ecosystem}", updates)
        for setting in ("interval: monthly", "open-pull-requests-limit:", "minor", "patch"):
            self.assertEqual(updates.count(setting), 3)

    def test_action_pins(self):
        for path in Path(".github/workflows").glob("*.y*ml"):
            workflow = path.read_text()
            self.assertIn("permissions:", workflow)
            for line in workflow.splitlines():
                if "uses:" in line:
                    self.assertRegex(line, r"@[a-f0-9]{40} # v\d")
            self.assertEqual(workflow.count("actions/checkout@"),
                             workflow.count("persist-credentials: false"))
