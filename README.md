# Homegrown

A personal AI assistant that learns who you are, kept in ordinary files on your own computer.

**[Start here: pick your computer and subscription](https://alexanderpico.github.io/homegrown/)**
You do not need a GitHub account or any technical background.

**Early preview.** The instructions have not yet been tested by a newcomer on a clean computer.

## What you get
- The [Hermes](https://hermesagent.com) app, connected to a subscription you choose
- A `MyAssistant` folder of plain text files: about you, your goals, your decisions
- A setup script the assistant follows: interview, first useful task, memory check
- A way to change subscriptions without starting over

## What stays on your computer, and what does not
Your folder and the app live on your computer. When you use a cloud model, the text the
assistant needs for each answer is sent to that company. Do not put anything in the folder
that you would not want sent.

## For technical people
- `setup/` is what the assistant reads. `docs/` is the website.
- After editing either, run `python3 scripts/build.py` to rebuild the downloadable ZIP.
- See [CONTRIBUTING.md](CONTRIBUTING.md). Reports from real first-time setups are the most useful.

Not affiliated with Nous Research, OpenAI, xAI or Anthropic.
