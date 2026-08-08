# devlog — Roadmap

A step-by-step plan. Each step is small enough to finish in one sitting. Check items off as you go.

The goal isn't just to build a CLI — it's to learn Go by hitting one new concept per step.

---

## Step 0 — Project setup

- [ ] Create `go.mod` (`go mod init github.com/azimhatami/devlog`)
- [ ] Create `.gitignore`
- [ ] Create folder structure (`cmd/devlog/`, `internal/storage/`, `internal/command/`)
- [ ] Write a minimal `cmd/devlog/main.go` that prints args
- [ ] Write a starter `README.md`

**Go concepts touched:** `package main`, `func main()`, `os.Args`.

**Verify:** Run `go run ./cmd/devlog`. You should see `devlog v0.1.0` and the args printed.

---

## Step 1 — Define the data model

The `Entry` is the heart of this app. Before we can add/list/search anything, we need to know what an entry looks like.

- [ ] Create `internal/entry/entry.go`
- [ ] Define a `struct Entry` with fields: `ID`, `Message`, `Tag` (optional), `Mood` (optional), `CreatedAt`
- [ ] Define a `type Mood string` with constants: `Productive`, `Stuck`, `Curious`, `Tired`
- [ ] Add JSON struct tags (`json:"..."`) to every field
- [ ] Import `Entry` in `cmd/devlog/main.go` and create one fake entry just to check it compiles

**Go concepts:** `struct`, exported vs unexported fields (capitalization), struct tags, custom string types with constants (poor man's enum).

**Mini exercise:** Try creating a `Mood` value that isn't one of your constants (e.g. `Mood("happy")`). Notice Go lets you — unlike TS's union types, Go has no closed set of string literals at compile time. This is a real limitation worth understanding early.

---

## Step 2 — Plug in a real CLI parser

Hand-parsing `os.Args` gets ugly fast. Let's use `cobra` (the most common CLI framework in Go).

- [ ] `go get github.com/spf13/cobra`
- [ ] In `cmd/devlog/main.go`, set up a root `cobra.Command` with `Use`, `Short`, `Version`
- [ ] Add a placeholder `add <message>` command that just logs the message for now
- [ ] Add `--tag` and `--mood` flags
- [ ] Run `go run ./cmd/devlog add "test" --tag backend`

**Go concepts:** working with a typed third-party module, `go.sum`, reading a library's exported API via `go doc` or your editor.

---

## Step 3 — File-based storage (read & write JSON)

We'll store entries in `~/.devlog/entries.json`. No database — keep it simple.

- [ ] Create `internal/storage/storage.go`
- [ ] Write a function `LoadEntries() ([]entry.Entry, error)` that reads the JSON file (returns empty slice if file doesn't exist)
- [ ] Write a function `SaveEntries(entries []entry.Entry) error` that writes the JSON
- [ ] Use `os`, `path/filepath`, and `os.UserHomeDir()` from the standard library
- [ ] Make sure the directory is created if missing (`os.MkdirAll`)

**Go concepts:** multiple return values, the `(value, error)` idiom, `if err != nil` pattern, `encoding/json`.

**Edge cases to handle:** file doesn't exist, file exists but is invalid JSON. Wrap errors with `fmt.Errorf("...: %w", err)` for a clear message.

---

## Step 4 — Implement the `add` command for real

Wire `add` to actually save entries to disk.

- [ ] Create `internal/command/add.go` that exports a `Run(message string, tag string, mood string) error` function
- [ ] Generate a unique `ID` (use `time.Now().UnixNano()` for now, or a counter)
- [ ] Build an `Entry`, append it, save the file
- [ ] Print a confirmation: `✔ Entry #42 saved.`
- [ ] In `cmd/devlog/main.go`, call `command.Run` from the cobra handler

**Go concepts:** functions returning `error`, propagating errors up the call stack instead of throwing/catching.

**Verify:** Run `devlog add "hello"` twice, then `cat ~/.devlog/entries.json`. You should see both entries.

---

## Step 5 — Implement `list`

Show entries on the terminal. Nice formatting matters.

- [ ] Create `internal/command/list.go`
- [ ] Add `list` command in `main.go`
- [ ] Support flags: `--today`, `--tag`, `--limit`
- [ ] Format each entry on one line: `#42  14:30  [backend]  finished auth middleware`
- [ ] If no entries match, print a friendly empty state

**Go concepts:** slices, writing a filter function by hand (`for` loop + `append`, since Go has no built-in `.filter()`), the `time` package for date comparisons.

**Mini exercise:** Write a function `FilterByTag(entries []entry.Entry, tag string) []entry.Entry` and notice you write the loop yourself — no generic `Array.filter` here (unless you explore Go generics later).

---

## Step 6 — Add color with a terminal library

Plain output is fine, but colors make a CLI feel polished.

- [ ] `go get github.com/fatih/color` (or `github.com/charmbracelet/lipgloss` for something fancier)
- [ ] Create `internal/format/formatter.go` with a `FormatEntry(e entry.Entry) string` function
- [ ] Use different colors for: id (gray), time (cyan), tag (yellow), mood emoji (none, just emoji)
- [ ] Update `list.go` to use the formatter

**Go concepts:** importing and using a small, focused third-party package; keeping formatting logic separate from I/O.

---

## Step 7 — Implement `search`

- [ ] Create `internal/command/search.go`
- [ ] Accept a query string, do a case-insensitive `strings.Contains` on `Message` and `Tag` (use `strings.ToLower`)
- [ ] Highlight the matched part in the output (use your color package)
- [ ] Print "Found N entries matching 'X'..."

**Go concepts:** the `strings` package, string comparison idioms.

---

## Step 8 — Implement `delete <id>`

- [ ] Add `delete <id>` command
- [ ] Confirm before deleting (use a simple `--yes` flag to skip confirmation, or use `charmbracelet/huh` for a real interactive prompt)
- [ ] Save back the filtered slice

**Go concepts:** parsing string args to numbers with `strconv.Atoi`, custom error types (`type NotFoundError struct{...}` implementing the `error` interface).

**Optional:** Install `github.com/charmbracelet/huh` and add a real interactive confirmation. Good for learning how third-party interactive TUI libraries work.

---

## Step 9 — Stats command

This is where Go's standard library really starts to shine.

- [ ] Create `internal/command/stats.go`
- [ ] Support `--week` and `--month`
- [ ] Group entries by tag using a `map[string]int`
- [ ] Group entries by day, find the most productive day
- [ ] Display a small text summary

**Go concepts:** `map[K]V`, iterating maps with `for k, v := range`, sorting map keys deterministically (maps have random iteration order in Go — this trips up everyone at first).

**Use:** standard `time` package for grouping by day/week (no need for an external date library like `date-fns`).

---

## Step 10 — Export

- [ ] `devlog export --format json > backup.json`
- [ ] `devlog export --format csv > backup.csv`
- [ ] `devlog export --format markdown > log.md`
- [ ] Use a `switch` on the format string, with a `default: return fmt.Errorf("unknown format: %s", format)` branch

**Go concepts:** `switch` statements, `encoding/csv`, writing to `os.Stdout` via `io.Writer` so the function is testable.

**Mini exercise:** Notice Go has no compile-time exhaustiveness checking like TS's discriminated unions — a missing case only fails at runtime. Write a test that covers every format to compensate.

---

## Step 11 — Polish & error handling

- [ ] Centralize error handling in `main.go`: print friendly messages, call `os.Exit(1)` on error
- [ ] Define a `DevlogError` struct implementing the `error` interface, with a `Code` field
- [ ] Make sure exit codes are correct
- [ ] Add `--help` text for each command (cobra generates most of this for you)

---

## Step 12 — Tests

Don't skip this. Go's built-in testing tools make this painless.

- [ ] Write tests in `internal/storage/storage_test.go` (most important — it touches the disk; use `t.TempDir()` for isolation)
- [ ] Write tests in `internal/format/formatter_test.go` (pure function, easy to test)
- [ ] Write a couple of tests for `FilterByTag` and the day-grouping logic
- [ ] Run `go test ./...`

**Go concepts:** the `testing` package, table-driven tests (the idiomatic Go pattern), `t.TempDir()`, `go test -cover`.

---

## Step 13 — GitHub & release

- [ ] Make sure `README.md` is complete (usage, install, screenshots/GIF)
- [ ] Add a `LICENSE` file (MIT)
- [ ] Push to GitHub
- [ ] Add a GitHub Actions workflow (`.github/workflows/ci.yml`) that runs `go test ./...` and `go build ./...` on every push
- [ ] (Optional) Set up `goreleaser` to publish cross-platform binaries on tagged releases

---

## Stretch ideas (after v1.0)

Pick whatever excites you:

- [ ] `devlog sync` — push/pull entries to a Gist or GitHub repo
- [ ] `devlog edit <id>` — open the entry in `$EDITOR`
- [ ] Tags autocomplete based on existing tags
- [ ] TUI mode with `bubbletea` (a full terminal UI framework — wild but cool)
- [ ] Daily reminder via cron
- [ ] AI summary of your week (`devlog summary --week`) using an LLM API
- [ ] Explore Go generics for a reusable `Filter[T any](items []T, pred func(T) bool) []T` helper

---

## Rules for yourself while building this

1. **Never ignore an error.** No `_ = doSomething()` without a good reason. Handle it or return it.
2. **Read the error message** before googling. Go errors are plain but precise.
3. **Use `go doc` and hover-over-types** in your editor to see inferred types — it's the fastest way to learn.
4. **Commit after each step.** Small commits, clear messages.
5. **Don't add a feature before checking the previous one off.** Stay in sequence.
6. **Run `gofmt` / `go vet` often.** Go has strong opinions about formatting — let the tools handle it instead of fighting style debates with yourself.
