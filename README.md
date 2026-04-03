# Terminal Label

Tiny floating labels for your terminal windows. Always on top, color-coded, draggable.

I built this because I run 4+ Claude Code sessions at once and they all say "Claude Code" in the title bar. I couldn't tell which terminal was my frontend, which was my API, and which was debugging prod.

`CLAUDE_CODE_DISABLE_TERMINAL_TITLE=1` exists, but that just *removes* the title. It doesn't *replace* it with anything useful. Terminal Label gives you a persistent, color-coded, floating label you can stick next to any terminal window.

<!-- TODO: Add a demo GIF here -->
<!-- ![demo](assets/demo.gif) -->

## Why

- **Claude Code** overrides your terminal title. Running multiple sessions? Good luck telling them apart. ([10+ GitHub issues](https://github.com/anthropics/claude-code/issues/3396) about this.)
- **SSH sessions** all look the same once you have 3+ servers open.
- **Docker / kubectl** terminals for staging vs prod -- one wrong command in the wrong terminal and you're having a bad day.
- **Dev servers** -- frontend, backend, database, worker. Which tab is which?

Terminal Label works regardless of what any tool does to your title bar, because it floats *above* the terminal, not inside it.

## Features

- Always-on-top floating labels
- 12 color-coded dots to visually distinguish terminals
- Draggable and resizable
- Spawn multiple labels with the + button or `Cmd+N`
- Labels persist across app restarts (position, text, color)
- Frameless, transparent, native macOS look
- Tiny footprint -- no menubar icon, no dock icon clutter

## Install

```bash
git clone https://github.com/1shanpanta/terminal-label.git
cd terminal-label
npm install
npm start
```

## Usage

1. Launch the app -- a floating label bar appears
2. Type a name (e.g., "frontend", "prod-ssh", "claude: refactor auth")
3. Click the color dot to cycle through colors
4. Drag it next to the terminal it belongs to
5. Hit `Cmd+N` or click `+` to add more labels
6. Close a label with the `x` button

Labels auto-save. Relaunch the app and everything is where you left it.

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Cmd+N` | New label |

## Built With

- [Electron](https://www.electronjs.org/)

## License

MIT
