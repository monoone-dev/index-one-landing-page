---
title: What Ivy can use and remember
description: Connect web search, Jira, Slack, Notion or ClickUp to Ivy, manage what it remembers about you, and set up briefs and a review of your notes.
keywords: ivy memory, connected services, web search, brave, jira, slack, notion, clickup, about me, findings, sources, briefs, knowledge review, contradictions, forget
---

Ivy answers from your meetings, notes and documents. You can also connect other services, control what it remembers, and have it prepare briefs and check your notes.

## Connect a service

Connected services work in the Mac app and are off until you set them up.

1. Open Settings › Connected services.
2. Choose **Connect** next to a service.
3. Read what leaves your Mac, then save your own key or token. It is kept in the macOS Keychain.
4. Give the one-time consent, for example **Allow web search**.

| Service | What Ivy can read | What you need |
| --- | --- | --- |
| Brave | Web search results | Brave Search API key |
| Jira | Issues | Site address, account email, API token |
| Slack | Messages you can open | User token with search access |
| Notion | Pages and databases shared with the integration | Integration token |
| ClickUp | Recently updated tasks | Workspace ID, API token |

For Brave, Jira, Slack and Notion, your redacted search query goes to the service. For ClickUp, IndexOne reads your recent tasks. Your notes and transcripts are not sent to any of them. What Ivy finds in Jira and Slack also passes through the AI you chose in Settings › Processing.

**Turn off** stops Ivy from reading a service. Your key stays in the Keychain until you choose **Remove key**.

To connect another tool, use **MCP server** on the same page. To let AI apps read your meetings, see [Connect AI apps with MCP](/docs/mcp/).

## Manage what Ivy remembers

Open **Ask Ivy** and choose **Memory**. It has three tabs:

- **Findings**: decisions and other claims from your materials, each with its source. On this Mac you can **Accept**, **Edit** or **Reject** a proposal.
- **About me**: facts about you, such as how you like to work.
- **Sources**: the meetings, notes and documents Ivy can read. **Add material** adds a document.

![Ivy memory with the tabs Findings, About me and Sources](shot:ivy "Ivy memory on this Mac")

On this Mac, **Import** in **About me** takes text pasted from ChatGPT or Claude and extracts facts from it. To stop Ivy learning about you, turn off **Remember facts about you** in Settings › Ivy memory and index, under **More**.

In an account, **Add entry** adds a fact yourself, up to 100. Only you see this memory. Findings belong to a Space, and your role there decides whether you change them or propose a change.

> [!WARNING]
> On this Mac, forgetting one fact or clearing them all also deletes your Ask Ivy history on this Mac, including unrelated conversations. Meetings, transcripts and notes stay.

## Get a regular brief

Briefs summarize your recent material on a schedule. They work in On this Mac.

1. Open More › **Briefs** and choose **Add a schedule**.
2. Enter a name, a day or daily, a time, and how many days to cover, from 1 to 90. A topic is optional.
3. Choose **Save**.

When a brief is waiting for review, choose **Save to Notes** or **Dismiss**. You can pause a schedule or choose **Refresh now**. A brief isn't shown while one of its sources is locked.

## Check your notes for problems

More › **Knowledge review** looks for contradictions, outdated references, older notes, unlinked mentions and notes nothing links to. It works in On this Mac.

1. Choose **Check now**, or tick **Check every week**.
2. Choose **Review** next to a finding. **Explain** asks your chosen AI why it matters.
3. Apply the suggested fix if there is one, or choose **Dismiss**.

Nothing changes until you confirm it. Folders with a lock are left out.

## Related pages

- [Ask Ivy](/docs/ivy/)
- [Knowledge map, people and analytics](/docs/graph-and-analytics/)
- [What leaves your Mac](/docs/data-flow/)
