# devlog — Roadmap

A step-by-step plan. Each step is small enough to finish in one sitting. Check items off as you go.

The goal isn't just to build a CLI — it's to learn TypeScript by hitting one new concept per step.

---

## Step 0 — Project setup (DONE)

- [x] Create `package.json`
- [x] Create `tsconfig.json` with strict mode on
- [x] Create `.gitignore`
- [x] Create folder structure (`src/`, `src/commands/`, `src/utils/`, `tests/`)
- [x] Write a minimal `src/index.ts` that prints args
- [x] Write a starter `README.md`

**TS concepts touched:** `string[]`, basic type annotation on a variable.

**Verify:** Run `npm install` → `npm run dev`. You should see `devlog v0.1.0` and the args printed.

---

## Step 1 — Define the data model

The `Entry` is the heart of this app. Before we can add/list/search anything, we need to know what an entry looks like.

- [ ] Create `src/types.ts`
- [ ] Define an `interface Entry` with fields: `id`, `message`, `tag` (optional), `mood` (optional), `createdAt`
- [ ] Define a `type Mood` as a union of literal strings: `'productive' | 'stuck' | 'curious' | 'tired'`
- [ ] Export both from `types.ts`
- [ ] Import `Entry` in `src/index.ts` and create one fake entry just to test the types compile

**TS concepts:** `interface`, `type` alias, **union of string literals**, optional properties (`?:`), exporting types.

**Mini exercise:** Try giving `mood` a value that's NOT in the union (e.g. `'happy'`). The compiler should yell at you. That's the whole point of TS — it caught a bug before you ran the code.

---

## Step 2 — Plug in a real CLI parser

Hand-parsing `process.argv` gets ugly fast. Let's use `commander` (it ships its own types — no `@types/...` needed).

- [ ] `npm install commander`
- [ ] In `src/index.ts`, set up a `Command` with name, description, version
- [ ] Add a placeholder `add <message>` command that just logs the message for now
- [ ] Add `--tag <tag>` and `--mood <mood>` options
- [ ] Run `npm run dev -- add "test" --tag backend`

**TS concepts:** Working with a typed third-party library, hover-over-types in your editor (try it!), reading library type definitions.

---

## Step 3 — File-based storage (read & write JSON)

We'll store entries in `~/.devlog/entries.json`. No database — keep it simple.

- [ ] Create `src/storage.ts`
- [ ] Write a function `loadEntries(): Promise<Entry[]>` that reads the JSON file (returns `[]` if file doesn't exist)
- [ ] Write a function `saveEntries(entries: Entry[]): Promise<void>` that writes the JSON
- [ ] Use `fs/promises`, `path.join`, and `os.homedir()` from Node's standard lib
- [ ] Make sure the directory is created if missing

**TS concepts:** `Promise<T>`, async/await with types, working with Node's built-in modules with `@types/node`.

**Edge cases to handle:** file doesn't exist, file exists but is invalid JSON. Throw with a clear message.

---

## Step 4 — Implement the `add` command for real

Wire `add` to actually save entries to disk.

- [ ] Create `src/commands/add.ts` that exports an `addCommand(message, options)` function
- [ ] Generate a unique `id` (just use `Date.now()` for now, or a counter)
- [ ] Build an `Entry` object, append it, save the file
- [ ] Print a confirmation: `✔ Entry #42 saved.`
- [ ] In `src/index.ts`, call `addCommand` from the commander handler

**TS concepts:** function signatures, return types, working with promises.

**Verify:** Run `devlog add "hello"` twice, then `cat ~/.devlog/entries.json`. You should see both entries.

---

## Step 5 — Implement `list`

Show entries on the terminal. Nice formatting matters.

- [ ] Create `src/commands/list.ts`
- [ ] Add `list` command in `src/index.ts`
- [ ] Support flags: `--today`, `--tag <tag>`, `--limit <n>`
- [ ] Format each entry on one line: `#42  14:30  [backend]  finished auth middleware`
- [ ] If no entries match, print a friendly empty state

**TS concepts:** `Array.prototype.filter` with **type predicates**, narrowing, optional chaining.

**Mini exercise:** Write a function `filterByTag(entries: Entry[], tag: string): Entry[]` and notice how the return type is inferred automatically.

---

## Step 6 — Add color with `chalk`

Plain output is fine, but colors make a CLI feel polished.

- [ ] `npm install chalk` (use v5+, it's ESM-only — or v4 if you stick with CommonJS)
- [ ] Create `src/utils/formatter.ts` with a `formatEntry(entry: Entry): string` function
- [ ] Use different colors for: id (gray), time (cyan), tag (yellow), mood emoji (none, just emoji)
- [ ] Update `list.ts` to use the formatter

**Note on chalk v5:** If you used `"module": "commonjs"` in `tsconfig.json`, install `chalk@4` instead. Don't fight ESM/CJS this early.

**TS concepts:** module imports, function types, return types of helper functions.

---

## Step 7 — Implement `search`

- [ ] Create `src/commands/search.ts`
- [ ] Accept a query string, do a case-insensitive `.includes()` on `message` and `tag`
- [ ] Highlight the matched part in the output (use chalk)
- [ ] Print "Found N entries matching 'X'..."

**TS concepts:** string methods, optional return types.

---

## Step 8 — Implement `delete <id>`

- [ ] Add `delete <id>` command
- [ ] Confirm before deleting (use a simple `--yes` flag to skip confirmation, or use `inquirer` if you want to learn prompts)
- [ ] Save back the filtered array

**TS concepts:** parsing string args to numbers, error messages with custom types.

**Optional:** Install `@clack/prompts` and add a real interactive confirmation. Excellent for learning typed promises.

---

## Step 9 — Stats command

This is where TS really starts to shine.

- [ ] Create `src/commands/stats.ts`
- [ ] Support `--week` and `--month`
- [ ] Group entries by tag using a `Record<string, number>`
- [ ] Group entries by day, find the most productive day
- [ ] Display a small text summary

**TS concepts:** `Record<K, V>`, `Map<K, V>`, utility types like `Partial<T>` and `Pick<T, K>`. This step is the most TS-rich one — take your time.

**Use:** `date-fns` for grouping by day/week. (`npm install date-fns`)

---

## Step 10 — Export

- [ ] `devlog export --format json > backup.json`
- [ ] `devlog export --format csv > backup.csv`
- [ ] `devlog export --format markdown > log.md`
- [ ] Use a **discriminated union** for the format so TS can narrow the logic per branch

**TS concepts:** discriminated unions, exhaustiveness checking with `never`.

**Mini exercise:** Add a 4th format in the type but don't handle it in the switch. TS should error. That's exhaustiveness in action.

---

## Step 11 — Polish & error handling

- [ ] Wrap the main entry point in a try/catch with friendly error messages
- [ ] Define a `class DevlogError extends Error` with an error code
- [ ] Make sure exit codes are correct (`process.exit(1)` on error)
- [ ] Add `--help` text for each command (commander does most of this for you)

---

## Step 12 — Tests

Don't skip this. Tests are where types pay back the most.

- [ ] `npm install -D vitest`
- [ ] Write tests for `storage.ts` (most important — it touches the disk)
- [ ] Write tests for `formatter.ts` (pure function, easy to test)
- [ ] Write a couple of tests for `filterByTag` and `groupByDay`

**TS concepts:** typed test fixtures, mocking `fs/promises`.

---

## Step 13 — GitHub & npm

- [ ] Make sure `README.md` is complete (usage, install, screenshots/GIF)
- [ ] Add a `LICENSE` file (MIT)
- [ ] Push to GitHub
- [ ] Add a GitHub Actions workflow (`.github/workflows/ci.yml`) that runs `npm test` and `npm run build` on every push
- [ ] (Optional) `npm publish` so people can `npx devlog`

---

## Stretch ideas (after v1.0)

Pick whatever excites you:

- [ ] `devlog sync` — push/pull entries to a Gist or GitHub repo
- [ ] `devlog edit <id>` — open the entry in `$EDITOR`
- [ ] Tags autocomplete based on existing tags
- [ ] TUI mode with `ink` (React for the terminal — wild but cool)
- [ ] Daily reminder via cron
- [ ] AI summary of your week (`devlog summary --week`) using an LLM API

---

## Rules for yourself while building this

1. **Don't use `any`.** Ever. If you're tempted, ask why and write the right type instead.
2. **Read the error message** before googling. TS errors are verbose but precise.
3. **Hover over variables** in your editor to see inferred types — it's the fastest way to learn.
4. **Commit after each step.** Small commits, clear messages.
5. **Don't add a feature before checking the previous one off.** Stay in sequence.
