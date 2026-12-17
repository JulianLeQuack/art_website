.PHONY: setup check template-check format-check lint test

# Bind Spec Kit to the approved M/L feature in this checkout, including fresh cloud sessions.
.PHONY: feature-check
feature-check:
	@test -n "$(FEATURE)" || { echo "Pass FEATURE=specs/<slug>"; exit 1; }
	@SPECIFY_FEATURE_DIRECTORY="$(FEATURE)" .specify/scripts/bash/check-prerequisites.sh --json --require-spec --require-tasks --include-tasks

setup:
	npm ci
	npx playwright install chromium firefox webkit --only-shell

check: template-check format-check lint test
	npm run build

template-check:
	python3 -B -m unittest discover -s scripts -p 'test_*.py'

format-check:
	npx prettier --check src tests public/content/*.json index.html *.ts *.js package.json tsconfig.json

lint:
	npx eslint .
	npx tsc --noEmit

test:
	npm test
