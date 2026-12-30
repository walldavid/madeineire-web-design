# MadeinEire Web Design

## Project documentation

For a new Codex or ChatGPT session, provide access to the current checkout and start with [AGENTS.md](AGENTS.md) and [the handoff](STATUS.md). See [setup](SETUP.md), [architecture](ARCHITECTURE.md), [decisions](DECISIONS.md) and [change history](CHANGELOG.md).

The single-page portfolio covers services, process, work, pricing and contact. Recent changes added Riverstown and improved mobile navigation, return-to-top links and visibility without JavaScript.

[HTML](index.html) defines section anchors, project cards and the form. [Styles](styles.css) and [JavaScript](script.js) control responsive navigation and reveals. The form posts to [contact.php](contact.php), which checks the company honeypot and visitor inputs before calling PHP mail. The Apache configuration redirects the bare domain to www.
