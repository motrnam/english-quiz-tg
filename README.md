# English Quiz Bot 🎯

A serverless Telegram quiz bot built on **Cloudflare Workers** that generates AI-powered multiple-choice vocabulary questions using **OpenRouter**. Each quiz presents a random word in a fill-in-the-blank sentence, with four tappable inline buttons. The bot instantly tells you whether you're right or wrong, highlights the correct answer, and lets you start a new quiz with a single tap.

No VPS, no database — just a Worker, a Telegram bot token, and an OpenRouter API key.

---

## ✨ Features

- **AI-Generated Quizzes**: Uses OpenRouter LLMs to create natural fill-in-the-blank sentences with plausible distractors.
- **Inline Button UI**: 2×2 grid of tappable answer buttons — no typing required.
- **Instant Feedback**: Correct/incorrect answers are marked with ✅/❌ emoji, and the answer is revealed on the same message.
- **One-Tap Replay**: A "🔁 New Quiz" button appears after every answer.
- **Authorization**: Only whitelisted Telegram user IDs can use the bot.
- **Session State**: Active quizzes are tracked in memory with guards against double-answering and stale sessions.
- **Serverless**: Runs entirely on Cloudflare Workers — no server to maintain.
- **Configurable Model**: Choose any OpenRouter-compatible model via the `OPENROUTER_MODEL` variable.

---

## 📋 Prerequisites

1. **Cloudflare Account** — [Sign up here](https://dash.cloudflare.com/sign-up).
2. **Telegram Bot Token** — Create a bot via [@BotFather](https://t.me/BotFather).
3. **Telegram User IDs** — Get yours from [@userinfobot](https://t.me/userinfobot).
4. **OpenRouter API Key** — Create one at [openrouter.ai/keys](https://openrouter.ai/keys).
5. **Node.js** (only if deploying via Wrangler CLI) — [Download here](https://nodejs.org/).

---

## ⚙️ Configuration

The project structure is:

```
english-quiz/
├── index.js              # Main Worker script (all bot logic)
├── wrangler.toml         # Cloudflare Worker configuration
└── package.json
```

### `wrangler.toml`

```toml
name = "english-quiz"
main = "index.js"
compatibility_date = "2024-01-01"

workers_dev = true
```

### `index.js` — Editable Variables

Open `index.js` and update the following at the top of the file:

```javascript
// Authorized Telegram user IDs (numbers or strings).
// Leave empty to deny everyone — add your own ID to get started.
const tg_users = [123456789]; // e.g., [123456789, 987654321]

// Vocabulary pool the bot draws quiz words from.
// Add or replace words as you like.
const words = ["apple", "brave", "quickly", "journey", "honest"];

// Bot webhook path (must match the URL you register).
const BOT_WEBHOOK = '/webhook';

// OpenRouter model to use for quiz generation.
let OPENROUTER_MODEL = 'openai/gpt-4o-mini';

// Placeholders — overwritten at runtime from env (see below).
let BOT_TOKEN = '';
let OPENROUTER_API_KEY = '';
```

> 💡 **Tip:** You can turn any list of words into the `words` array using [this helper script](https://gist.github.com/motrnam/6502837f84e6615928d6d59631cb2f1f).

### Secrets

Secrets are **not** stored in `index.js` — the Worker reads them from the environment at request time. Set them with Wrangler:

```bash
npx wrangler secret put BOT_TOKEN
npx wrangler secret put OPENROUTER_API_KEY
```

Optionally override the default model:

```bash
npx wrangler secret put OPENROUTER_MODEL
```

If either `BOT_TOKEN` or `OPENROUTER_API_KEY` is missing, the Worker fails fast with `Server misconfigured: missing secrets`.

---

## 🚀 Deployment

### Method 1: Using Wrangler CLI (Recommended)

Requires [Node.js](https://nodejs.org/) installed.

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Log in to Cloudflare:**
   ```bash
   npx wrangler login
   ```

3. **Set secrets** (see [Secrets](#secrets) above):
   ```bash
   npx wrangler secret put BOT_TOKEN
   npx wrangler secret put OPENROUTER_API_KEY
   ```

4. **Deploy the Worker:**
   ```bash
   npm run deploy
   ```
   *(This runs `wrangler deploy` as defined in `package.json`.)*

5. Wrangler will print your Worker's live URL, e.g.:
   ```
   https://english-quiz.<your-subdomain>.workers.dev
   ```

### Method 2: Manual Deployment via Cloudflare Dashboard

1. Log in to your [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Navigate to **Workers & Pages** in the left sidebar.
3. Click **Create Worker**.
4. Name it `english-quiz` and click **Deploy**.
5. Click **Edit Code** in the upper right.
6. Delete the default code, open `index.js` on your machine, and paste its full contents into the editor.
7. Update `tg_users` and `words` directly in the editor.
8. Go to **Settings → Variables and Secrets** and add:
   - `BOT_TOKEN` (as a secret)
   - `OPENROUTER_API_KEY` (as a secret)
   - `OPENROUTER_MODEL` (optional, as a plain text variable)
9. Click **Save and Deploy**.
10. Note your Worker's URL — you'll need it in the next step.

---

## 🔗 Registering the Webhook

Telegram needs to know where to send updates. Visit this URL in any browser after deploying:

```
https://YOUR_WORKER_DOMAIN.workers.dev/registerWebhook
```

For example:

```
https://english-quiz.myusername.workers.dev/registerWebhook
```

You should see a JSON response like:

```json
{"ok":true,"result":true,"description":"Webhook was set"}
```

---

## 🎮 Usage

1. Open your bot in Telegram.
2. Send `/start` (or `/quiz` or `/new_quiz`) to receive your first quiz.
3. Read the fill-in-the-blank sentence and tap one of the four inline buttons.
4. The bot immediately marks your choice:
   - ✅ next to the correct answer
   - ❌ next to your wrong pick (if applicable)
   - A toast message tells you the answer.
5. Tap **🔁 New Quiz** to play again.

### Commands

| Command | Description |
|---|---|
| `/start` | Start a new quiz (also verifies the bot is responding) |
| `/quiz` | Alias for `/new_quiz` |
| `/new_quiz` | Generate a fresh quiz |
| `new_quiz` | Plain-text alias (no slash required) |

---

## 🔐 Authorization

The bot checks every message and button press against the `tg_users` array in `index.js`. Unauthorized users receive:

> ❌ You are not authorized to use this bot.

Add your Telegram user ID to `tg_users` before deploying, or no one — including you — will be able to use the bot.

---

## 🧠 How It Works

```
Telegram  ──webhook──▶  Cloudflare Worker  ──▶  OpenRouter (quiz generation)
                              │
                              ├──▶  quizSessions Map (in-memory state)
                              │
                              └──▶  Telegram Bot API (send/edit messages)
```

1. Telegram forwards updates to `/webhook`.
2. The Worker checks the sender against `tg_users`.
3. On `/new_quiz`, it picks a random word from `words` and asks OpenRouter for a JSON quiz.
4. The model response is validated (exactly 4 options, `correctIndex` in range) and stored in `quizSessions` keyed by a short quiz ID.
5. The quiz is rendered as a message with 2×2 inline buttons.
6. When a button is tapped, the Worker looks up the session, marks the answer, edits the message with ✅/❌ labels, and shows a toast.
7. The "🔁 New Quiz" button starts the cycle over.

---

## ⚠️ Limitations

- **In-memory sessions**: `quizSessions` lives in the Worker's memory and resets on cold starts or across isolates. Old quiz IDs will return `Quiz expired`. For production use, back it with KV or Durable Objects.
- **No persistence**: `words` and `tg_users` are hardcoded — there's no admin panel or database. Edit `index.js` to change them.
- **No per-user rate limiting**: OpenRouter calls are unrestricted per user. Add throttling if you open the bot to many people.
- **Single webhook**: The Worker handles one bot per deployment.

---

## 🛠️ Troubleshooting

| Symptom | Likely cause |
|---|---|
| `Server misconfigured: missing secrets` | `BOT_TOKEN` or `OPENROUTER_API_KEY` not set |
| `❌ You are not authorized to use this bot.` | Your Telegram ID isn't in `tg_users` |
| `Quiz expired` on button press | Worker restarted and lost the in-memory session — send `/new_quiz` |
| `⚠️ Could not generate a quiz.` | OpenRouter request failed — check API key, model name, and credit balance |
| `⚠️ Quiz generator returned invalid data.` | Model returned malformed JSON — try a stronger model via `OPENROUTER_MODEL` |
| Webhook page returns an error | Check that `BOT_TOKEN` is set correctly and the Worker is deployed |

---

## 📄 License

MIT — use it, fork it, remix it.