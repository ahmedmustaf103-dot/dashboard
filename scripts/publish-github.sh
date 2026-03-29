#!/usr/bin/env bash
set -euo pipefail
# One-time: run `gh auth login` in this folder (opens browser / device code).
# Usage: ./scripts/publish-github.sh [repo-name]
# Default repo name: pulse-dashboard

REPO_NAME="${1:-pulse-dashboard}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if ! command -v gh >/dev/null 2>&1; then
  echo "Install GitHub CLI: https://cli.github.com (e.g. brew install gh)"
  exit 1
fi

gh auth status >/dev/null 2>&1 || {
  echo "Not logged in. Run: gh auth login"
  exit 1
}

if git remote get-url origin >/dev/null 2>&1; then
  echo "Remote 'origin' already exists. Push with: git push -u origin main"
  exit 1
fi

gh repo create "$REPO_NAME" --public --source=. --remote=origin --push

echo "Done. Repo: https://github.com/$(gh api user -q .login)/$REPO_NAME"
