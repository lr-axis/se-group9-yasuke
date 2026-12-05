# Speak with Yasuke

BU Software Engineering 2026/27, Coursework 1 (Group 9): a web-based conversational experience with Yasuke, the African retainer of the warlord Oda Nobunaga in 1580s Japan.

- **Front end:** React (Vite) in `client/`
- **Back end:** Express in `server/`
- **Conversation engine:** our own JSON persona (`server/data/persona.json`) plus matching logic (`server/services/chatService.js`). No LLM in the core.

**Live version:** https://se-group9-yasuke.vercel.app (published by Luca after changes are merged into `main`).

## Run it (two terminals)

```bash
# terminal 1: the server, on http://localhost:4000
cd server
npm install
npm start

# terminal 2: the website, on http://localhost:5173
cd client
npm install
npm run dev
```

Run the tests: `cd server && npm test`

## How a message flows

```mermaid
flowchart LR
    U["User types a message"] --> R["React ChatPage<br/>client/src/api.js"]
    R -->|"POST /api/chat"| M["middleware/validateMessage.js"]
    M --> C["controllers/chatController.js"]
    C --> S["services/chatService.js<br/>matchIntent, reply"]
    S --> D[("data/persona.json")]
    S -->|"match found"| A["Yasuke's answer + suggestions + state"]
    S -->|"no match"| F["In-character fallback"]
    A --> R
    F --> R
```

## Repository layout

```text
client/                 React app (Vite)
  src/api.js            every call to the server lives here
  src/pages/            HomePage, ChatPage
  src/components/       MessageLog, SuggestionChips, MessageInput
server/                 Express API
  server.js             starts the app
  routes/               which endpoints exist
  controllers/          what each endpoint does
  services/             conversation logic (no Express, easy to test)
  middleware/           input validation
  data/persona.json     Yasuke's intents, answers, fallbacks
  tests/                node --test unit and API tests
docs/                   user stories, requirements, sources, decisions, test log
```

## Working together
Read [CONTRIBUTING.md](CONTRIBUTING.md) before your first change.

## AI use
Parts of this repository (the initial skeleton) were produced with AI assistance (Claude), as permitted for this coursework (Tier 3). The team reviews, understands and takes responsibility for all code. Every use of AI is recorded in `docs/ai-use.md` for the report.
