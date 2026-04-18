#!/usr/bin/env bash
# Sources nvm when present so `npm run dev` uses Node from .nvmrc (fixes terminals that skip ~/.bashrc).
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
# nvm conflicts with npm_config_prefix when set globally (e.g. by some installers)
unset npm_config_prefix 2>/dev/null || true
if [[ -s "$NVM_DIR/nvm.sh" ]]; then
  # shellcheck disable=SC1090
  . "$NVM_DIR/nvm.sh"
  if [[ -f .nvmrc ]]; then
    nvm use >/dev/null 2>&1 || nvm use
  fi
fi

NODE_MAJOR="$(node -p "Number(process.versions.node.split('.')[0])" 2>/dev/null || echo 0)"
if [[ "$NODE_MAJOR" -lt 20 ]]; then
  echo "SilverShield needs Node.js 20.9+. This shell is using: $(command -v node 2>/dev/null || echo no node) ($(node -v 2>/dev/null || echo unknown))" >&2
  echo "Install nvm: https://github.com/nvm-sh/nvm — then: cd $(pwd) && nvm install && npm run dev" >&2
  exit 1
fi

exec "$@"
