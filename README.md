# Homegrown

A personal AI assistant that learns who you are, kept in ordinary files on your own computer.

**[Start here: pick your computer and subscription](https://alexanderpico.github.io/homegrown/)**
You do not need a GitHub account or any technical background.

**Early preview.** The instructions have not yet been tested by a newcomer on a clean computer.

## What you get
- A choice of app: [Hermes](https://hermesagent.com) on your computer, or Grok Bot in xAI's cloud
- A ten-minute first session: a short chat, one real piece of help, then an offer to remember it
- A `MyAssistant` folder of plain text files on your computer: about you, your goals, your decisions
- Help with backups and recovery, and phone access when you want it
- A way out: say you want to stop and it helps remove what it set up
- Care for your computer: it watches disk space if you allow it, and raises local AI only when
  your computer can handle it and it would help
- An assistant that keeps going: it notices repeated work and suggests a skill, an import, a
  reminder or a specialist when that would help, and takes "not now" or "never" for an answer

## Updates
Say "update" to your assistant. It also checks about once a week and asks before changing
anything. It works out which version you have, applies each step up to the latest, keeps a
backup, and leaves your own notes alone.

To stop all checks, say "disconnect from Homegrown updates". Your files and assistant keep
working, but you get no more fixes. It also disconnects by itself if this project is retired
or its site stays unreachable for months.

## What stays on your computer, and what does not
Your folder lives on your computer. If the place you keep it syncs to a cloud service, that company gets a
copy too; the assistant checks and tells you. Anything the assistant reads is sent to the company that
runs the AI model, so it can answer. With Grok Bot, the app, its conversations and uploads are on xAI's servers.
Do not put anything in the folder that you would not want sent.

## For technical people
- `setup/` is what the assistant reads. `docs/` is the website.
- After editing either, run `python3 scripts/build.py` to rebuild the downloadable ZIP.
- See [CONTRIBUTING.md](CONTRIBUTING.md). Reports from real first-time setups are the most useful.

Not affiliated with Nous Research, OpenAI, xAI, X or Anthropic.
