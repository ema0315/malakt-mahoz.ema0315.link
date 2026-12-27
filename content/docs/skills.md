# Skills

The AI gets the name and description of each active skill, and reads the full text for work that matches the description.

## Format

Paste a whole `SKILL.md` into the text of a skill, and its `name` and `description` fill the name and description fields.

```markdown
---
name: q7xk2mvp
description: When to use this skill
---

Instructions for the AI
```

## Skill Folders

`<name>/SKILL.md` in these folders of your home folder is listed as a global skill. Edit the file to change the skill.

| Folder |
| --- |
| `.claude/skills` |
| `.agents/skills` |
| `.codex/skills` |
| `.cursor/skills` |
| `.config/opencode/skills` |
| `.pi/agent/skills` |

| Topic | Behavior |
| --- | --- |
| `CLAUDE_CONFIG_DIR` | When set, it replaces `.claude`. |
| WSL | When the shell of the AI is WSL, its home folder is read too. |
| Updates | Files are read again with each message. |
| Same name | Listed as one skill. |

## Global and Workspace

Skills of a workspace also apply to its subworkspaces. Chats use the open workspace, automatic work uses the workspace of the task.

For synced tasks and workspaces, skills apply only when they name them.

## Calls with “/”

Type `/` or `／` at the start of the chat input or after a space to list the active skills. Choosing one inserts `/name` without the spaces of the name, and the AI uses that skill.

On a PC, move with ↑↓, choose with Enter or Tab, and close with Esc. On a phone, tap a skill.

## Where Tasks Go

A task requested without a workspace, while none is open, follows the global skill “タスクの入れ先”. If nothing there fits, the AI picks a workspace and adds the choice to the skill.

A time like “11時” without morning or evening means the evening when the morning time has passed today and the evening time has not.
