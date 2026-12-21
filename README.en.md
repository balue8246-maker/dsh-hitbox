# DSH Hitbox

Five comic-book shortcuts for **DeepSeek Harness**. Ask for a progress update without losing the message you were writing, or get a handoff ready before moving to a new chat.

![OK, SWARM, REPORT, PARDON and HANDOFF](docs/row.png)

[Download the ready-to-install ZIP](https://github.com/balue8246-maker/dsh-hitbox/releases/latest/download/dsh-hitbox.zip) · [中文](README.md) · [Issues](https://github.com/balue8246-maker/dsh-hitbox/issues)

| Move | What a click sends |
| --- | --- |
| **OK!!!** | The literal text `OK`, not a system permission grant. |
| **SWARM!!!** | Ask the agent to parallelize independent work. |
| **REPORT!!!** | Ask for a progress update. |
| **PARDON???** | Ask for another explanation in beginner-friendly language. |
| **HANDOFF!!!** | Ask for a plain-text handoff you can copy into a new thread. |

**Hover animates. A click sends immediately.** The last four prompts are in Chinese, even with the English UI. See [the exact strings](src/client.js). The plugin requests steering during an active run and queues otherwise. Normal model usage applies. It does not itself spawn agents, move schedules or open a new session.

## Install

Community plugin for the DeepSeek Harness Web UI, tested with DSH `0.3.0-rc.2`. Not a browser extension. You need local plugin installation access on the machine running DSH.

Give the ZIP to your DSH assistant and say: “Follow INSTALL_FOR_AI.md to install DSH Hitbox in this profile. Check compatibility and duplicates first. Verify the five buttons without sending a message.”

Or extract it to a permanent location and select the directory containing `package.json` in **Plugins → Add plugin**. No build, dependency installation or API key required. Refresh the page if needed. The installation is linked to the folder and applies to the entire profile. Remove the plugin before deleting the folder.

The buttons use the space beside the composer, or form a single row above it when space is tight. Reduced motion is respected. The artwork is embedded SVG. No third-party requests, analytics or background services. The selected text goes through your existing DSH session and model provider, without your draft or attachments. If delivery is uncertain, check the conversation before retrying.

## Development

Run `node build.mjs` to regenerate the bundled client, then `node check.mjs` for offline submission and artwork checks. Neither command needs npm dependencies. Do not test by clicking buttons in someone else's conversation.
