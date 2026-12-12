# 📌 Mail Sticky Notes

> Turn the "please-handle-this" emails in your inbox into a sticky-note wall.  
> Open DSH and see at a glance: **what do I need to deal with right now?**

[中文](README.md) · [English](README.en.md)

A small local tool that runs inside DeepSeek Harness (DSH). It connects to your mailbox (IMAP), picks out the emails that need your attention lately, and turns them into sticky notes pinned to the right side of the main window. Edit them, recolor them, mark them done, delete them — and **anything you changed by hand will never be quietly overwritten**. All data stays on your own computer.

> There are two ways to detect todos: **Rule mode** (the default — no network, no API key needed) and **LLM mode** (enabled only after you add an API key). The top bar always tells you which one is active. If an LLM call fails, it automatically falls back to Rule mode — a single failed detection never breaks the whole sync.

---

## Why install it

| The hassle you know | How it helps |
| --- | --- |
| Too many emails, afraid of missing an action item | Automatically turns emails with action requests into sticky notes — visible the moment you open the window |
| You use a todo app but things still get messy | Every note links back to its source email, so the origin is always clear |
| You hate tools that change your content behind your back | Fields you edited by hand are locked; later syncs never overwrite them, they only show "new update available" |
| You don't want to hand your privacy to a third party | Passwords are encrypted locally; phone numbers and ID numbers are masked before anything is sent to an LLM |
| Your company mailbox fails when the network drops | Offline? You can still view and edit old notes — the UI shows "Offline" instead of a blank screen |
| You don't want to pay for AI | Works fine with no API key — keyword matching still finds your todos |

---

## Features

- **Direct mailbox connection**: enter your email address, IMAP server, port and app password once, then click "Pull Mail". Defaults to the last 3 days, max 50 emails per pull — both configurable.
- **Smart detection**:
  - Rule mode: finds todos by action words in Chinese/English (please, reply, ASAP, deadline, 请, 麻烦, 需要, 前完成 …). Marketing and system notices go to the left-side log only — no sticky note.
  - LLM mode: uses an OpenAI-compatible API (e.g. DeepSeek) to extract a structured title, description, due date and priority. Falls back to Rule mode if not configured or if the call fails.
- **Auto sync (optional, off by default)**: when on, it pulls at your configured interval (60 min by default); when off, it never touches the network in the background — only "Pull Mail" connects.
- **No duplicates, no thread scatter**: deduplicated by Message-ID, so pulling the same email 3 times won't create 3 notes; a new email in the same thread updates that note's "latest update" and highlights it for 2 seconds.
- **Your manual edits are protected**: edits are saved instantly and flagged "manually edited"; later syncs **never overwrite** them — new updates only show a hint, and you decide whether to accept.
- **The sticky wall**: mail feed on the left + notes on the right, reflowing into 1/2/3/4 columns as the window resizes; status filters, search, a collapsible "Done" group, delete with confirmation, and a 5-second undo (multiple deletions at once).
- **Done stays done**: completed or deleted threads never resurrect on their own; if a new action request appears in the same thread, it goes to a "To confirm" queue and waits for you to click "Reactivate".
- **Free-form cards are a separate module**: content / color / status, kept apart from mail todos.
- **Local storage + export**: data lives in a local SQLite database; export to JSON or Markdown.
- **Works offline**: view and edit old notes without a connection.
- **Encrypted credentials**: mailbox password and LLM key are stored with AES-256-GCM encryption; the key file is readable only by the current user (`<profile>/mail-sticky-notes/.secret-key`).
- **Redacted content**: phone numbers, ID numbers, bank card numbers and verification codes are masked before text is sent to an LLM.
- **Multiple accounts**: add several IMAP accounts; sync pulls them in turn — one failing doesn't affect the others.
- **Small attachments**: inline text attachments (`text/*`, under 20 KB) join detection; others only record their filename.
- **Desktop notifications**: optionally pop a notification when a new todo appears.
- **Keyboard friendly**: `j` / `k` (or arrow keys) move between notes, `Enter` opens details, `e` toggles done, `/` focuses search, `Esc` cancels.
- **Full Chinese/English UI**: the `EN / 中` button in the top bar switches everything — top bar, sidebar, note wall, filters, search, empty states, settings, detail dialog, toasts, server error messages, sample data and Markdown export. Instant, no restart needed.
- **Tactile feedback**: buttons nudge and shadow slightly when pressed, status filters bounce, toasts slide in; all motion stops automatically if your system has "Reduce motion" enabled.
- **First-run guide**: fill in your mailbox settings, or click "Try with sample data" to see it in action first.

---

## Requirements

| Requirement | Notes |
| --- | --- |
| DeepSeek Harness desktop | DSH must be installed first |
| Node.js 20+ | **Only needed to rebuild the plugin** — regular users don't need it |
| An IMAP mailbox | And you must know how to generate an "app password / authorization code" (QQ, 163, corporate mail all generate it in their web settings) |

---

## Configure mailbox & detection

Fill these in the plugin settings:

| Field | What it is | Example |
| --- | --- | --- |
| Email address | Your inbox address | `you@example.com` |
| IMAP server | Your provider's IMAP host | `imap.qq.com` / `imap.163.com` |
| Port | Usually 993 (implicit TLS) or 143 | `993` |
| App password | The authorization code from web settings — **never your login password** | — |
| Pull range (days) | 3 by default | `3` |
| Per-pull limit | 50 by default | `50` |
| Auto sync | Off by default; when on, pulls at the interval | Off |
| Sync interval (min) | Only applies when auto sync is on, minimum 1 | `60` |
| Enable LLM detection | When checked, calls an OpenAI-compatible API | Off |
| API base URL | OpenAI-compatible base URL | `https://api.deepseek.com/v1` |
| Model name | The model to call | `deepseek-chat` |
| API key | LLM secret; stored locally only | `sk-...` |

Common IMAP servers: QQ Mail `imap.qq.com:993`, 163 Mail `imap.163.com:993`, Gmail `imap.gmail.com:993` (needs an App Password). After filling in, click "Test Connection": it really connects once and previews how many "likely todos" are in recent emails; save, then click "Pull Mail" to import.

> Mailbox password and LLM key are stored separately in the local SQLite credential area — they never appear in the `/state` endpoint, UI echo, or exports, and are never uploaded. Saved values in the settings form always show as empty — leaving a field blank means "don't change it".

---

## Install & launch

### For users: install from the plugin market (recommended)

1. Open DSH → **Plugins**, and turn on **Custom plugin indexes** under experimental plugins.
2. Switch to the **Discover** tab, click **Add index source**, and enter:

   ```
   https://nk6tnyvw2z-pixel.github.io/dsh-mail-sticky-notes/index.json
   ```

3. Find **Mail Sticky Notes** in the list, click install; then enable it in the plugin list and refresh the page.
4. Click "Mail Sticky Notes" in the left sidebar. The first launch opens the guide: fill in your mailbox, or click "Try with sample data" to look around first.

> Market install needs access to GitHub (the plugin is pulled straight from the GitHub repo). If your network blocks GitHub, use the developer route below.

### Install a specific version (for rollback or testing)

In DSH, ask the agent to run `plugin_manager`'s `install_bundle` with this target:

```
git+https://github.com/nk6tnyvw2z-pixel/dsh-mail-sticky-notes.git#<40-char-commit>
```

Copy the commit from the repo's Commits page, or run `3-填commit.cmd` in this repo to see the current value.

### For developers: run from source

```powershell
npm install
npm run build
```

Connect the built directory to the current DSH profile, either:

- **Recommended**: in DSH, ask the agent to run `plugin_manager`'s `install_bundle` with this project directory as the target; or
- Manual symlink (Windows needs Developer Mode or an admin PowerShell):

```powershell
New-Item -ItemType SymbolicLink `
  -Path "$env:DSH_PROFILE_DIR\node_modules\@local\mail-sticky-notes" `
  -Target "D:\DSH\mail-sticky-notes"
```

Then enable "Mail Sticky Notes" in DSH's plugin list, refresh, and click it in the left sidebar. The first launch opens the guide.

---

## How to use

1. **First-run guide**: fill in your mailbox settings and click "Test Connection", or click "Try with sample data".
2. **Pull mail**: click "Pull Mail" at the top; the result says "Added N, skipped M". With auto sync off, the app never connects in the background; with it on, the host pulls at the interval and the UI refreshes within seconds.
3. **Want LLM mode?** Check "Enable LLM detection" in settings and fill in the API URL and key; a failed call automatically falls back to Rule mode and the top-bar label updates accordingly.
4. **Empty state**: when the note area is empty, there's a clear message with three entries — configure / sample data / pull.
5. **Keyboard**: `Tab` focuses a card, `Enter` / `Space` expands the original text.

### Data & privacy

- The database is `mail-sticky-notes.sqlite` under the DSH profile directory (located via `DSH_PROFILE_DIR`).
- The local REST API only accepts same-origin page requests and validates a write token generated at each startup; it never listens on the public network.
- Network requests all have timeouts (IMAP and LLM calls 12 s, Test Connection 35 s); failures are categorized as "authorization failed / network unreachable / TLS handshake failed / other" so you can tell what to fix.
- Exports contain no credentials (mailbox password and API key are stored separately — never in exports).

---

## Testing

```powershell
npm run test
```

Covers rule detection, import deduplication, manual-field protection, the to-confirm queue, time parsing, export escaping, schema migration, and translation completeness (every Chinese UI key has English; English exports contain no Chinese UI text). All run offline with a "fake mailbox" — no real account needed.

### Maintaining translations

UI copy uses the Chinese original as its key; the English table lives in `scripts/i18n-zh-en-*.tsv` (format: `Chinese<TAB>English`; keep `{placeholders}` verbatim):

```bash
node scripts/i18n-build.mjs   # generate src/client/i18n-en.ts from the TSV; report missing/extra keys
node scripts/i18n-check.mjs   # check that every tr()/tf() key in source is translated
node tests/run.mjs            # tests/i18n.ts checks again; a missing translation fails the test
```

When adding UI copy: write the Chinese → if it shows in the English UI, add a TSV line → regenerate. Server (host) messages only need their Chinese original registered in `src/client/i18n-server.ts`; the client swaps them by language at display time.

> UI copy completeness is checked automatically by `tests/i18n.ts`. Real browser click-through still needs a manual pass in DSH — the repo has no Playwright dependency and the panel has no standalone page that a script can drive.

---

## Packaging

This project is a DSH bundle — no separate Electron packaging is needed. Build outputs are `index.js` (host) and `client.js` (browser), distributed with DSH; after editing `client.js`, just refresh the page.

---

## Directory structure

```
mail-sticky-notes/
├── src/
│   ├── host/        # SQLite, IMAP pull, LLM/rule detection, incremental import, auto sync, REST API
│   │   ├── secrets.ts   # credential encryption (AES-256-GCM)
│   │   ├── redact.ts    # redact sensitive info before sending out
│   │   └── ...          # db / imap / sync / api / rules / llm / classify
│   ├── client/      # React sticky wall
│   │   ├── entry.tsx      # main app & panel
│   │   ├── components.tsx # detail dialog & shared dialog behavior (split out of entry)
│   │   ├── i18n.ts        # language state + tr()/tf()/trServer()
│   │   ├── i18n-en.ts     # English table (generated by scripts/i18n-build.mjs — don't edit by hand)
│   │   ├── i18n-server.ts # Chinese/English server messages
│   │   ├── styles.ts      # all styles
│   │   └── format.ts      # date/copy formatting
│   └── shared/      # shared types & defaults
├── tests/           # dependency-free assert scripts (includes i18n completeness)
├── scripts/         # one-off scripts for translation collect/generate/check, component extraction
├── index.js         # built host entry
├── client.js        # built browser entry
├── cordis.patch.yml # DSH loader patch
├── build.mjs        # esbuild build script
└── README.md
```

---

## Troubleshooting

| Symptom | What to do |
| --- | --- |
| Panel doesn't show | Confirm the plugin is enabled and refresh; first use auto-selects "Mail Sticky Notes" |
| "Authorization failed" | App password is wrong or expired — regenerate the authorization code in your mailbox's web settings |
| Can't connect to server | Check server address and port; if 993 is blocked, try 143 and uncheck "Implicit TLS" |
| No new notes | Make sure recent emails really contain action requests (please / reply / ASAP / deadline / 请 / 麻烦 / 需要 / 前完成); marketing and pure notices don't create notes. Click "Test Connection" to see the "likely todos" count |
| Key configured but shows "Rule mode" | Check that "Enable LLM detection" is checked and the API URL is filled; or this call failed and fell back (host log has `LLM 识别失败，降级规则`) |
| UI shows "Offline" | Local API unreachable (DSH host not running or exited); old notes remain viewable and editable — after recovery click "Pull Mail" or reopen the panel to refresh |
