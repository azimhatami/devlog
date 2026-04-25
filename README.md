# devlog

A simple command-line tool to log your daily development work — what you built, what you learned, what you struggled with.

Built with TypeScript, mostly as a learning project, but actually useful day-to-day.

## Status

Work in progress. See [TODO.md](./TODO.md) for the roadmap.

## Why?

I wanted something lighter than a notes app and more structured than a text file. `devlog` lives in the terminal where I already am, takes one line to capture a thought, and gives me searchable history of what I worked on.

## Planned usage

```bash
# Log something you just did
devlog add "finished implementing the auth middleware" --tag backend

# See today's entries
devlog list --today

# Search across everything
devlog search "typescript"

# Get weekly stats
devlog stats --week

# Export everything
devlog export --format json > backup.json
```

## Getting started (development)

```bash
# Install dependencies
npm install

# Run in dev mode (no build step)
npm run dev -- add "my first entry"

# Build for production
npm run build

# Run the built version
node dist/index.js add "my first entry"
```

## Tech stack

- **TypeScript** (strict mode)
- **Node.js** ≥ 18
- CLI parsing, file storage, and other dependencies will be added as the project grows — see [TODO.md](./TODO.md).

## License

MIT
