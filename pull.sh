#!/bin/sh
set -e

REPO_URL="https://github.com/Pivot-Mkg/jd-ind.git"
REPO_DIR="/var/www/app/jd-india-2"
BRANCH="master"

if [ ! -d "$REPO_DIR/.git" ]; then
  git clone "$REPO_URL" "$REPO_DIR"
fi

git -C "$REPO_DIR" pull origin "$BRANCH"
