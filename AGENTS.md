# MadeinEire Web Design

## Session workflow

1. Read [STATUS.md](STATUS.md) and [CHANGELOG.md](CHANGELOG.md). Review [ARCHITECTURE.md](ARCHITECTURE.md), [DECISIONS.md](DECISIONS.md), [README.md](README.md) and [SETUP.md](SETUP.md) before changing related behaviour.
2. Check `git status -sb`, `git log -5 --oneline` and local diffs. Preserve uncommitted work. On a clean main branch use `git pull --ff-only origin main` to catch up. Investigate divergence before merging. Treat previous next steps as context, not authorisation.
3. Preserve accessible menu state, anchor targets and the no-script fallback. Keep form field names aligned with PHP. Use synthetic data and avoid live submissions.
4. Run relevant project checks from SETUP and check documentation links and `git diff --check`. Keep secrets, private data and personal correspondence out of handoffs.
5. After every meaningful change, refresh STATUS with the date, completed work, checks and limitations, unfinished changes, blockers and next steps. Add a dated CHANGELOG entry. Update ARCHITECTURE for structural changes, DECISIONS for lasting choices and reasons, README for usage and SETUP for environments.
6. Include the documentation with the related commit. When pushing, verify the remote revision and distinguish local checks from deployment results. If stopping early, leave a handoff that another session can use without chat history.
