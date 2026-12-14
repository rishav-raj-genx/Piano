# Piano

An interactive 18-key browser piano built with HTML, CSS, and vanilla JavaScript featuring real MP3 note samples (`C` through `F1`), QWERTY keyboard shortcuts, visual key-press animations, and horizontal scroll support on mobile screens.

**Live Demo:** [https://rishav-raj-genx.github.io/Piano/](https://rishav-raj-genx.github.io/Piano/)

## Features

- **18 Playable Keys:** Covers natural notes (`C` to `F1`) and sharps/flats (`C#`, `D#`, `F#`, `G#`, `Bb`, `C#1`, `D#1`) backed by individual MP3 audio files.
- **Keyboard & Pointer Input:** Play via mouse/touch click or keyboard shortcuts (`Q`–`P`, `L` for white keys; `Z`–`M` for black keys) with live pressed state highlights.
- **Live Note Indicator:** Announces the currently played note and shortcut inside an accessible status region (`#noteStatus`).

## Tech Stack

- HTML5 `<audio>` playback via `Audio()` API
- CSS3 Grid layout with responsive scrollable keyboard deck
- Vanilla JavaScript (`ES6+`, `Map`-based key dispatch)

## Project Structure

```text
Piano/
├── index.html   # 18 piano key buttons, note status banner, inline SVG favicon
├── style.css    # Dark stage styling, black/white key grid, active states
├── piano.js     # Unified click/keyboard dispatcher and Audio() playback
├── *.mp3        # 18 individual note MP3 audio files
└── LICENSE      # MIT License
```

## Running Locally

No build step is required. Serve the repository directory over HTTP so audio files load cleanly:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

## Limitations

- Polyphonic audio uses per-trigger `Audio` instances without a sustain pedal control, octave shifter, or MIDI input support.
- No automated test suite is configured.

## License

Licensed under the [MIT License](LICENSE).
