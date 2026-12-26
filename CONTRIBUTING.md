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
