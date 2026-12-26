# Changing subscription, app or computer

Your record is the MyAssistant folder on your computer. It moves with you.

## New subscription
In Hermes, connect the new account and pick its model. In Grok Bot, the app chooses the
model. Then ask: `What am I working on?`

## New app
- **Grok Bot to Hermes:** install Hermes and run `hermes migrate grok-bot`, which brings
  over Bots, skills and routines. Then run setup again with START.md; it keeps your files.
  Turn off the old routines so they do not run twice.
- **Hermes to Grok Bot:** run setup again with START.md in Grok Bot. Skills and the rule are
  added there; schedules have to be set up again.

## New computer
Move the MyAssistant folder. For Hermes also run `hermes backup` on the old computer and
`hermes import FILE` on the new one. Then update the folder path in the standing rule.
