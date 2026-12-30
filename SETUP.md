# MadeinEire Web Design setup

From a clean checkout of main, run `git pull --ff-only origin main` and read [the current handoff](STATUS.md). Keep machine-specific settings outside Git.

## Local development and checks

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the root and open http://127.0.0.1:8000/index.html. This serves files only. No frontend build is required. Run `node --check script.js`. For PHP use `php -l contact.php` and `php -S 127.0.0.1:8000` with test mail settings. PHP’s local server does not reproduce Apache rewrites.

## Before release

Confirm the target PHP host and mail configuration. Publish only site assets, contact.php and intended server configuration. Exclude Git and internal Markdown. Check the www redirect, sitemap, mobile menu and portfolio with JavaScript disabled.

Review [project instructions](AGENTS.md) and [operating notes](README.md) before publishing.
