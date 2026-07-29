cat > README.md << 'EOF'
# devlog

A simple command-line tool to log your daily development work — what you built, what you learned, what you struggled with.

Built with Go, mostly as a learning project, but actually useful day-to-day.

## Status

Work in progress. See [TODO.md](https://github.com/azimhatami/devlog/blob/master/TODO.md) for the roadmap.

## Why?

I wanted something lighter than a notes app and more structured than a text file. `devlog` lives in the terminal where I already am, takes one line to capture a thought, and gives me searchable history of what I worked on.

## Planned usage

```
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

```
# Build the binary
go build -o devlog ./cmd/devlog

# Run without building
go run ./cmd/devlog add "my first entry"

# Run the built version
./devlog add "my first entry"
```

## Tech stack

* Go (>= 1.21)
* CLI parsing, file storage, and other dependencies will be added as the project grows — see [TODO.md](https://github.com/azimhatami/devlog/blob/master/TODO.md).

## License

MIT
