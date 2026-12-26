# Using it from a phone

Offer only when they want it: they mention being away, ask on their phone, or want
reminders there. It lets whoever holds that phone or chat account direct the assistant, so
say that first, and say how to turn it off.

Check the app's current instructions before starting; these screens change.

## Hermes
The computer must be on, awake and signed in.

| Way | Good | Cost |
|---|---|---|
| Telegram (Messaging, Telegram, "Create with QR") | Easiest | Messages pass through Telegram and are not end-to-end encrypted |
| Hermes Mobile app | Connects to their computer; with Tailscale Serve, only their own devices can reach it | More setup: Tailscale on computer and phone, and a Nous account |

Suggest Telegram for everyday light use and Hermes Mobile if their material is sensitive.
Allow only their own account, in a one-to-one chat. For Hermes Mobile use Tailscale Serve
(never "Funnel"), keep Hermes listening on this computer only and require the Nous sign-in.
A Cloudflare tunnel is a public web address protected only by sign-in: use it only if they
already understand that. Never open a port on the router. Running in the background
at login is a change to their computer: ask.

## Grok Bot
Install the Grok Bot app on the phone and sign in with the same account. Bots and chats are
there. MyAssistant is on their computer, so it can be read only when that computer is on
with the app open; otherwise say so.

## After
Test with a harmless made-up question, not one that pulls private details. Note the method
in MACHINE.md. Suggest a screen lock.

To stop, act on the computer: turn off Telegram in Messaging, or turn off Web access and
remove the Tailscale or tunnel route. Then confirm the phone can no longer connect.
