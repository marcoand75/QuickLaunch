# QuickLaunch

**Quick launcher popup**: shows the icons of a folder's files above the taskbar, centered on the mouse; one click opens a file. Appearance customizable via JSON.

| | |
|---|---|
| **Project site** | <https://marcoand75.github.io/QuickLaunch/> |
| **Repository** | <https://github.com/marcoand75/QuickLaunch> |
| **Documentation language** | English (Italian version: [README.md](README.md)) |
| **License** | [PolyForm Noncommercial 1.0.0](LICENSE.md) — free, non-commercial use |

> Italiano: [README.md](README.md)

## Demo

<video src="https://github.com/user-attachments/assets/c0390d49-c89b-4217-87c2-07dfad98cd00" controls width="420"></video>

## Description

**QuickLaunch** is a Windows application (.NET 10, WinForms) that displays a popup with the icons of the files in a given folder. The popup appears above the taskbar, centered on the mouse position, and opens files with a single click. It supports:

- filtering files by extension;
- a customizable appearance via a JSON configuration file (colors, borders, corners, animations, glass effect);
- asynchronous icon loading with in-memory and on-disk caches;
- DPI scaling (high-resolution displays).

## Requirements

- Windows 10 or Windows 11.
- .NET 10 SDK to build: `dotnet build` (the app produces `QuickLaunch.exe`).

## Usage

```bash
QuickLaunch.exe -folder "<folder_path>" [-config "tema1.json"] [-ext ".extension"]
```

### Parameters

| Parameter | Description |
|-----------|-------------|
| `-folder` | Folder containing the files (required) |
| `-config` | JSON configuration file (optional, looked up next to the executable) |
| `-ext` | Filter files by extension (optional, e.g. `.exe`, `.lnk`) |

### Example

```bash
QuickLaunch.exe -folder "C:\MyFolder" -config "tema1.json" -ext ".lnk"
```

- **Esc** closes the popup; it also closes when it loses focus.
- Without arguments, a help window is shown.

## Configuration

The JSON configuration file (sample included: `quicklaunch/tema1.json`) customizes colors, animations, borders, and visual effects.

### `tema1.json` example

```json
{
  "TextColorHex": "#FFFFFF",
  "PanelColorHex": "#303030",
  "CornerRadius": 25,
  "AnimationSpeed": 0,
  "EnableGlassEffect": true,
  "GlassBlurAmount": 10,
  "BorderThickness": 2,
  "BorderColorHex": "#FFFFFF"
}
```

### Configuration parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `TextColorHex` | string | `"#000000"` | File-name text color |
| `PanelColorHex` | string | `"#FFFFFF"` | Panel background color |
| `BackgroundColorHex` | string | `"#F0F0F0"` | Window background color |
| `CornerRadius` | int | `15` | Corner radius of the rounded corners (px) |
| `AnimationSpeed` | int | `15` | Open animation speed (ms per step) |
| `EnableAnimations` | bool | `true` | Enables the fade-in animation |
| `EnableGlassEffect` | bool | `true` | Enables the modern glass effect |
| `GlassBlurAmount` | int | `10` | Blur intensity (partially supported effect) |
| `BorderThickness` | int | `1` | Border thickness (px) |
| `BorderColorHex` | string | `"#404040"` | Border color |
| `MaxHeight` | int | `600` | Maximum popup height (px) |
| `IconSize` | int | `32` | Icon size (px) |
| `ButtonWidth` | int | `180` | Button width (px) |
| `ButtonHeight` | int | `42` | Button height (px) |
| `ShowFileExtensions` | bool | `false` | Shows the extension in the file name |

Missing values fall back to the defaults; an invalid JSON file shows a warning and the default configuration is applied.

## Icon cache

Icons are kept in two levels so the popup opens instantly:

- **In-memory cache**: `ConcurrentDictionary<string, Bitmap>` — instant access within a session.
- **On-disk cache**: `%LocalAppData%\QuickLaunch\IconCache\` — persists across sessions.
- **Automatic invalidation**: the cache key is a SHA-256 hash of the path, extension, file sizes, and modification dates; it changes when the folder changes.

## Technologies

- **Windows Forms** with custom drawing (GDI+) for rounded corners and visual effects.
- **Task.Run** + `CancellationToken` for asynchronous icon loading without blocking the UI.
- **CreateParams `WS_EX_LAYERED`** for glass-effect support (Windows 10/11).
- **DPI scaling** `PerMonitorV2` for high-resolution displays.

## License

**[PolyForm Noncommercial 1.0.0](https://www.polyformproject.org/licenses/noncommercial/1.0.0)** — the software is free, but **not for commercial use**: personal, hobby, research, educational, and nonprofit use are allowed; commercial use is excluded. See [LICENSE.md](LICENSE.md).

## Technical note

`SystemIcons.Application` is a shared operating-system resource: it must not be disposed, unlike dynamically created `Bitmap` and `Icon` instances (the fallback path uses `ToBitmap()`, which creates a new copy). Trying to dispose `SystemIcons` would leak GDI+ resources.

## Project site

Bilingual (IT/EN) presentation site: <https://marcoand75.github.io/QuickLaunch/> — published with GitHub Pages (workflow `.github/workflows/pages.yml`). Site conventions: [SITE_STANDARD.md](SITE_STANDARD.md).
