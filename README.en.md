# DSH Hitbox

Five comic-book shortcuts for **DeepSeek Harness**. Ask for a progress update without losing the message you were writing, or get a handoff ready before moving to a new chat.

![The dot unfolds five shortcuts; a clicked one rides lightning up and bursts into its message bubble](docs/hitbox-bubble.gif)

[Download the ready-to-install ZIP](https://github.com/balue8246-maker/dsh-hitbox/releases/latest/download/dsh-hitbox.zip) · [中文](README.md) · [Issues](https://github.com/balue8246-maker/dsh-hitbox/issues)

**Click, and it lands as a message** · The shortcut rides a bolt of lightning up into the chat and bursts on the bubble it has just become. The animation is only an overlay, sized to the bubble. The message itself leaves the moment you click.

**Fold and unfold** · One orange dot on the top-right edge of the composer does both. The row also folds by itself after each message. Toggling never sends anything. Your browser remembers the folded state locally.

| Move | What a click sends |
| --- | --- |
| **OK!!!** | Go ahead with the plan you just recommended, verify it yourself, and stop to ask about anything outside the agreed scope or needing separate authorization. Read the recommendation before you click. This is a chat message, not a system permission grant. |
| **SWARM!!!** | Find the slowest step, hand independent work to parallel subagents, then combine and check it. |
| **REPORT!!!** | Report item by item: what is done, how it was verified, what is left, what needs my decision. |
| **PARDON???** | Explain that again with the example in front of me, and say which option you recommend. |
| **HANDOFF!!!** | Write a complete plain-text handoff I can copy into a new thread. |

**Hover animates. A click sends immediately.** All five prompts are in Chinese, even with the English UI. See [the exact strings](src/client.js). The plugin requests steering during an active run and queues otherwise. Normal model usage applies. It does not itself spawn agents, move schedules or open a new session.

## Install

Community plugin for the DeepSeek Harness Web UI. Tested with DSH `0.3.0-rc.4` and `rc.5` in a Chromium browser. Safari has not been tested yet. Not a browser extension. You need local plugin installation access on the machine running DSH.

Give the ZIP to your DSH assistant and say: “Follow INSTALL_FOR_AI.md to install DSH Hitbox in this profile. Check compatibility and duplicates first. Verify the five buttons without sending a message.”

Or extract it to a permanent location and select the directory containing `package.json` in **Plugins → Add plugin**. No build, dependency installation or API key required. Refresh the page if needed. The installation is linked to the folder and applies to the entire profile. Remove the plugin before deleting the folder.

The buttons use the space beside the composer, or form a single row above it when space is tight. With reduced motion enabled, a click simply sends and folds. The artwork is embedded SVG. No third-party requests, analytics or background services. The selected text goes through your existing DSH session and model provider, without your draft or attachments. If delivery is uncertain, check the conversation before retrying.

## Development

Run `node build.mjs` to regenerate the bundled client, then `node check.mjs` for offline submission and artwork checks. Neither command needs npm dependencies. Do not test by clicking buttons in someone else's conversation.
