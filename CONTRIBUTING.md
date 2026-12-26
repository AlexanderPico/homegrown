# Contributing

Open an issue or a pull request.

Most wanted:
- What happened when someone new followed the steps (computer, subscription, where they got stuck)
- Corrections to download links, menu names or plan requirements
- Other apps that can work from the same `setup` folder

Never include real personal information in an issue or a file.

Edit `setup/` or `docs/`, run `python3 scripts/build.py`, and commit what it rebuilds.

## Releasing a change to `setup/`
A released version never changes. People update from it.
1. Raise the number in `setup/VERSION` and describe the change in `release.json`
   (set `security` true only for a fix people should not wait for).
2. Write `docs/updates/<version>.md`: steps to get from the previous version, or
   "No extra steps." Updates run these in order, so each one covers only its own step.
3. Run the build, commit, then tag `v<version>` and push the tag.

## Retiring the project
Add `retire.json` at the top level: `{"date": "YYYY-MM-DD", "reason": "one plain sentence"}`.
Run the build, commit and push. Installed copies (1.4.0 and later) then disconnect at their
next check and download nothing more, so publish any last fix well before this. Keep the
site up. If the repository or account may be compromised, do not rely on this: ask people
to say "disconnect from Homegrown updates" to their assistant. Copies older than 1.4.0
ignore both; their owners need to delete the update line from the standing rule, including
any specialist's.
