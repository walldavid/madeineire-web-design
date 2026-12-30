# MadeinEire Web Design architecture

The single-page portfolio covers services, process, work, pricing and contact. Recent changes added Riverstown and improved mobile navigation, return-to-top links and visibility without JavaScript.

## How the parts interact

[HTML](index.html) defines section anchors, project cards and the form. [Styles](styles.css) and [JavaScript](script.js) control responsive navigation and reveals. The form posts to [contact.php](contact.php), which checks the company honeypot and visitor inputs before calling PHP mail. The Apache configuration redirects the bare domain to www.

## Change boundaries

Preserve accessible menu state, anchor targets and the no-script fallback. Keep form field names aligned with PHP. Use synthetic data and avoid live submissions.

See [design decisions](DECISIONS.md) and the [operating guide](README.md).
