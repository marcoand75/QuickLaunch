# QuickLaunch

**Popup di avvio rapido**: mostra le icone dei file di una cartella sopra la taskbar, centrato sul mouse; un clic apre il file. Aspetto personalizzabile via JSON.

| | |
|---|---|
| **Sito di progetto** | <https://marcoand75.github.io/QuickLaunch/> |
| **Repository** | <https://github.com/marcoand75/QuickLaunch> |
| **Lingua della documentazione** | Italiano (versione inglese: [README.en.md](README.en.md)) |
| **Licenza** | [PolyForm Noncommercial 1.0.0](LICENSE.md) — libera, uso non commerciale |

> English version: [README.en.md](README.en.md)

## Demo

<video src="https://github.com/user-attachments/assets/c0390d49-c89b-4217-87c2-07dfad98cd00" controls width="420"></video>

## Descrizione

**QuickLaunch** è un'applicazione Windows (.NET 10, WinForms) che mostra un popup con le icone dei file presenti in una cartella specificata. Il popup appare sopra la taskbar, centrato rispetto alla posizione del mouse, e permette di aprire i file con un clic. Supporta:

- filtro dei file per estensione;
- aspetto personalizzabile tramite file di configurazione JSON (colori, bordi, angoli, animazioni, effetto vetro);
- caricamento asincrono delle icone con cache in memoria e su disco;
- DPI scaling (schermi ad alta risoluzione).

## Requisiti

- Windows 10 o Windows 11.
- .NET 10 SDK per la compilazione: `dotnet build` (l'app produce `QuickLaunch.exe`).

## Utilizzo

```bash
QuickLaunch.exe -folder "<percorso_cartella>" [-config "tema1.json"] [-ext ".estensione"]
```

### Parametri

| Parametro | Descrizione |
|-----------|-------------|
| `-folder` | Cartella contenente i file (obbligatorio) |
| `-config` | File di configurazione JSON (opzionale, cercato accanto all'eseguibile) |
| `-ext` | Filtra i file per estensione (opzionale, es. `.exe`, `.lnk`) |

### Esempio

```bash
QuickLaunch.exe -folder "C:\LaMiaCartella" -config "tema1.json" -ext ".lnk"
```

- **Esc** chiude il popup; il popup si chiude anche quando perde il focus.
- Senza argomenti viene mostrata una finestra di aiuto.

## Configurazione

Il file di configurazione JSON (esempio incluso: `quicklaunch/tema1.json`) permette di personalizzare colori, animazioni, bordi ed effetti visivi.

### Esempio `tema1.json`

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

### Parametri di configurazione

| Parametro | Tipo | Default | Descrizione |
|-----------|------|---------|-------------|
| `TextColorHex` | string | `"#000000"` | Colore del testo dei nomi file |
| `PanelColorHex` | string | `"#FFFFFF"` | Colore di sfondo del pannello |
| `BackgroundColorHex` | string | `"#F0F0F0"` | Colore di sfondo della finestra |
| `CornerRadius` | int | `15` | Raggio degli angoli arrotondati (px) |
| `AnimationSpeed` | int | `15` | Velocità dell'apertura (ms per passo) |
| `EnableAnimations` | bool | `true` | Abilita l'animazione fade-in |
| `EnableGlassEffect` | bool | `true` | Abilita l'effetto vetro moderno |
| `GlassBlurAmount` | int | `10` | Intensità del blur (effetto parzialmente supportato) |
| `BorderThickness` | int | `1` | Spessore del bordo (px) |
| `BorderColorHex` | string | `"#404040"` | Colore del bordo |
| `MaxHeight` | int | `600` | Altezza massima del popup (px) |
| `IconSize` | int | `32` | Dimensione delle icone (px) |
| `ButtonWidth` | int | `180` | Larghezza dei bottoni (px) |
| `ButtonHeight` | int | `42` | Altezza dei bottoni (px) |
| `ShowFileExtensions` | bool | `false` | Mostra l'estensione nel nome file |

I valori assenti usano i default; un file JSON non valido mostra un avviso e applica la configurazione predefinita.

## Cache icone

Le icone vengono memorizzate in due livelli per aprire il popup istantaneamente:

- **Cache in memoria**: `ConcurrentDictionary<string, Bitmap>` — accesso istantaneo nella sessione.
- **Cache su disco**: `%LocalAppData%\QuickLaunch\IconCache\` — persistenza tra le sessioni.
- **Invalidazione automatica**: la chiave della cache è un hash (SHA-256) di percorso, estensione, dimensioni e date di modifica dei file; cambia quando la cartella cambia.

## Tecnologie

- **Windows Forms** con drawing personalizzato (GDI+) per bordi arrotondati ed effetti visivi.
- **Task.Run** + `CancellationToken` per il caricamento asincrono delle icone senza bloccare l'UI.
- **CreateParams `WS_EX_LAYERED`** per il supporto dell'effetto vetro (Windows 10/11).
- **DPI scaling** `PerMonitorV2` per gli schermi ad alta risoluzione.

## Licenza

**[PolyForm Noncommercial 1.0.0](https://www.polyformproject.org/licenses/noncommercial/1.0.0)** — il software è gratuito, ma **non per uso commerciale**: uso personale, hobby, ricerca, istruzione e organizzazioni non profit sono permessi; l'uso commerciale è escluso. Vedi [LICENSE.md](LICENSE.md).

## Nota tecnica

`SystemIcons.Application` è una risorsa condivisa del sistema operativo: non va disposalizzata, a differenza di `Bitmap` e `Icon` create dinamicamente (per il fallback si usa `ToBitmap()`, che crea una copia nuova). Tentare di disposalizzare `SystemIcons` causerebbe un leak delle risorse GDI+.

## Sito di progetto

Sito bilingue (IT/EN) di presentazione: <https://marcoand75.github.io/QuickLaunch/> — pubblicato con GitHub Pages (workflow `.github/workflows/pages.yml`). Per le convenzioni del sito: [SITE_STANDARD.md](SITE_STANDARD.md).
