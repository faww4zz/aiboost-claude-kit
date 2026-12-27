# Microsoft Copilot

Checked on Microsoft's own pages: 27 December 2026. Screens differ between companies, so ask what they see.

## First, find out which Copilot they have

Ask them to open Copilot in the browser with their work account, go to the home page, and read the label under their name.

| Label | What it means for building |
|---|---|
| Copilot Chat (Basic) | Build an **agent with instructions**. They add the file themselves each time |
| M365 Copilot (Basic) | Same as above. The name sounds paid, but it is not |
| M365 Copilot (Premium) | Build a **skill**, or an agent that can also read their work files |

If they cannot check, build the agent with instructions. It works for the most people. Say that is why you chose it.

## Basic: build an agent with instructions

An agent here is a saved set of instructions with a name. Give them these four parts to paste:

1. **Name:** 30 characters at most
2. **Description:** one sentence
3. **Instructions:** 8,000 characters at most. Leave out the skill header, it is not needed here
4. **A starter line** they can click or type each time

Steps:

1. Open Copilot in the browser and sign in with the work account.
2. In the left menu, open **Agents**, then **New agent**.
3. Choose **Skip** or **Configure** to go to the settings page.
4. Paste the name, description and instructions.
5. Test it on the preview side, then press **Create**.

Each time: open the agent, add the file with **+** or type **/** and pick the file, then send the starter line.

Limits to say plainly, once:
- It cannot look through their mail, Teams chats or company folders by itself.
- Company files cannot be stored inside the agent. Paste the rules or the SOP text into the instructions.
- Some companies switch off agent building. If New agent is missing, save the instructions in a Word file or OneNote and paste them into a new chat each time.

## Premium: build a skill

Easiest way, by chat:

1. In the left menu, open **Plugins**, then **Add**, then **New skill**.
2. Paste the finished skill text and ask Copilot to make it into a skill.
3. If it gives a zip to download, go to **Plugins**, **Add**, **Upload**, and choose that file.

Uploading a file you made: a single `SKILL.md`, or a zip with `SKILL.md` **directly inside, not in a folder**.

Each time: start a new chat, add the file with **+** or type **/** and pick it, then ask in their own words. Copilot can use the skill by itself when the request matches, or they can pick it.

Some screens still show **Agents**, **More agents**, **Add**, **Upload skill** instead. Some companies cannot use chat skills. Then build the agent with instructions.

Premium can also run a saved prompt on a schedule. Mention it only if the task comes on a fixed day.

## Official pages to check

- Which licence: support.microsoft.com/en-us/microsoft-365-copilot/what-copilot-license-do-i-have
- Skills in Copilot Chat: learn.microsoft.com/en-us/plugins/build-copilot-chat-skills
- Skills, step by step: support.microsoft.com/en-us/microsoft-365-copilot/create-edit-skills-copilot
- Build an agent: learn.microsoft.com/en-us/plugins/agent-builder-build-agents
