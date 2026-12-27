# Compact sidebar and turn navigation for DeepSeek Harness

[中文](README.md) · Windows desktop · [MIT](LICENSE)

The expanded sidebar starts at **240 px** instead of 280 px. Collapsing it keeps a **56 px icon rail**. Turn marks sit on the **right edge of the main chat**, with previews opening toward the transcript. These are navigation marks, not message timestamps.

The plugin keeps native resize and navigation controls. It uses the same sidebar sizing rule whether or not a session has a right panel open.

## Install

Verified locally on DeepSeek Harness **Windows desktop 0.4.0-rc.1**. Other releases, browser mode and macOS have not been verified. No Better Sidebar or build step is required.

1. [Download the ZIP](https://github.com/LkyCo/dsh-compact-navigation/archive/refs/heads/main.zip) and extract it to a permanent location, or run `git clone https://github.com/LkyCo/dsh-compact-navigation.git`.
2. In DSH, open **Plugins → Add plugin** and select the folder containing `package.json` and `cordis.patch.yml`. If the installer accepts a Git URL, use `https://github.com/LkyCo/dsh-compact-navigation.git`.
3. Check that **Compact sidebar and turn navigation** is enabled. Follow any refresh or restart prompt from DSH.

Local installs link to the folder. Keep it in place. Do not install a second copy if `@local/dsh-compact-navigation` is already installed. Back up and remove overlapping legacy sidebar CSS before enabling the plugin.

## Preferences

Open **Settings → General → Chat experience → Compact sidebar and turn navigation**. Press Enter or leave a field to save, or press Esc to cancel. Reset affects this plugin only. Disable it in Plugins to restore the original layout.

| Controls | Default values in CSS pixels |
| --- | --- |
| Sidebar width / icon rail / side padding | 240 / 56 / 10 |
| Navigation / session title / time text | 13 / 12.5 / 9.5 |
| Section / brand text | 11.5 / 15 |
| New session / navigation / workspace / session heights | 34 / 32 / 30 / 28 |

Drag the divider to resize. On a wide window, collapse and reopen with `Ctrl+B` to return to the base width. With defaults, the visual range is about 240–380 px; native widths below 280 px hit the 240 px floor. Turn marks may be hidden with fewer than two turns, insufficient space, or a temporary session overlay.

DSH updates may change layout attributes or selectors. Please [report issues](https://github.com/LkyCo/dsh-compact-navigation/issues) with the DSH version, display scaling and reproduction steps. Redact personal information from screenshots.

## DSH 0.4 support

`v1.2.1` targets DSH `0.4.0-rc.1`. The 0.4 sidebar and turn navigator still expose the `data-slot`, `data-sidebar-*` and `data-index` anchors. This release also removes the previous build-hash selectors and uses stable local class-name suffixes such as `sidebarCol`, `panelRow` and `rowResting`, so CSS Modules hash changes do not disable the layout.

## Development

The repository root is the bundle. Node.js 20+ is sufficient to rebuild the precompiled client. No project dependencies are needed.

```sh
node build.mjs
node build.mjs --check
node --check index.js
node --check client.js
```

Edit [styles](src/sidebar-ui.css), [preferences UI](src/client.js) or [option definitions](options.json), then regenerate and commit `client.js`. Host validation uses the schema library bundled with DSH. The plugin makes no external requests, reads no chat text and does not modify the DSH installation.
