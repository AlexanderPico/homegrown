# Backup and recovery

A copy on the same disk is not a backup. Record what is set up in MACHINE.md.

## When
- Offer a backup after the first few days, once their folder holds something they would
  miss. Do not wait for the two-week check-in.
- Each check-in: confirm the last copy is recent by looking at it, not by assuming.
- No backup, or the newest is over a month old: say so, at most once a month. This counts
  as safety, so it is allowed in quiet mode. "Never" stops it.
- Before a large change (moving computers, a big import), make a fresh copy.

## Look first
Documents may already sync to a cloud service (OneDrive, iCloud, Dropbox and others).
Check before suggesting anything. If it syncs, tell them their folder is already sent to
that company. Syncing also copies deletions, so check that the service keeps old versions.

## What to back up
1. **MyAssistant**: their record. Small. A sync service they already use, or an external
   drive. Let them choose; say who will hold the copy.
2. **The app** (chats, skills, settings): in Hermes, Settings, Backup & Transfer, or
   `hermes backup`. That file contains sign-ins and keys: keep it on a private drive, never
   share it, and do not put it in a shared, public or cloud-synced folder. Keep the latest two or three.
   Grok Bot keeps chats and Bots on xAI's servers; its folder backup is still MyAssistant.

## Prove it
Once, and after changing the method: open one file from the backup copy and show them it
matches. Test each backup separately, never over live files. For the app backup, read the
output for "incomplete" or skipped files, and check the file opens as a ZIP; that shows it
is readable, not that everything is in it. Write the date in MACHINE.md. Never say "you are backed up" without having seen it.

## Recovery
Do not overwrite anything until you have copied what is there now. A restored or recreated
`kit.json` never turns updates on: if you do not know the earlier setting, write
`"updates": "off"` and ask them.
- **A file deleted or damaged:** restore that file from the backup or the service's version
  history, or from `kit-backup` after a bad update.
- **New or wiped computer:** install the app and restore MyAssistant. To restore the app
  backup too: stop the Hermes background service and close the app, back up anything
  already set up there, then run `hermes import FILE`. It replaces current settings and
  sign-ins. Check chats and skills, sign in again if asked, then restart. Or skip the import
  and run START.md again, which keeps their files. Check the folder path in the standing rule.
- **Lost or stolen computer:** from another device, change passwords, sign out all sessions
  on connected accounts, and revoke any API keys and bot tokens the app held (for Telegram,
  `/revoke` in BotFather). Remove the computer from Tailscale or the tunnel.
