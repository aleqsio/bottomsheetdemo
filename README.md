# react-native-bottom-sheet · showcase video

A 75s announcement-style showcase for [@swmansion/react-native-bottom-sheet](https://github.com/software-mansion-labs/react-native-bottom-sheet), built with Expo (demos) + Remotion (video).

## Layout

```
bottomsheetdemo/
├── demo-app/           # Expo app with six feature demos
│   └── app/demos/      # one screen per feature
├── video/              # Remotion project that assembles the showcase
│   ├── src/scenes/     # Hook, title, tagline, feature, install, outro
│   └── public/recordings/  # drop your screen recordings here (mp4)
└── record.sh           # helper: capture a demo from the iOS simulator
```

## Video script (~75s @ 30fps)

| Scene | Time | Keyword | Recording |
|---|---|---|---|
| Hook | 0–3s | "BOTTOM SHEETS." | — |
| Title | 3–7s | react-native-bottom-sheet | — |
| Tagline | 7–11s | NATIVE. COMPOSABLE. PRODUCTION-READY. | — |
| Native | 11–21s | NATIVE PERFORMANCE | `native.mp4` |
| Content | 21–31s | CONTENT-BASED SIZING | `content.mp4` |
| Modal | 31–41s | INLINE + MODAL | `modal.mp4` |
| Scroll | 41–51s | SCROLL NEGOTIATION | `scroll.mp4` |
| Position | 51–61s | POSITION TRACKING | `position.mp4` |
| Programmatic | 61–69s | PROGRAMMATIC DETENTS | `programmatic.mp4` |
| Install | 69–73s | `npm i @swmansion/react-native-bottom-sheet` | — |
| Outro | 73–75s | github URL + SWM | — |

## Workflow

### 1. Run the demo app on the iOS simulator
```bash
cd demo-app
npm run ios
```
This boots the simulator and installs the Bottom Sheet Showcase app.

### 2. Preview the Remotion video
```bash
cd video
npm run dev
```
Without any recordings present, every feature scene shows a labelled placeholder where the phone footage will go.

### 3. Record each demo
With the simulator booted, from the project root:
```bash
./record.sh native
./record.sh content
./record.sh modal
./record.sh scroll
./record.sh position
./record.sh programmatic
```
Each invocation:
1. Deep-links the simulator to the right demo screen.
2. Waits for you to press ENTER.
3. Records with `xcrun simctl io recordVideo` until you press CTRL+C.
4. Re-encodes to H.264 mp4 and drops it in `video/public/recordings/`.

Aim for ~10 seconds per recording. The video scene durations assume that length.

### 4. Render the final video
```bash
cd video
npm run build           # → out/bottomsheet.mp4
```

## Notes

- Default detents in the demos use `'content'` for auto-sized snap points, fixed pixel heights for peek positions, and `programmatic(720)` for code-only fullscreen reach.
- Each demo screen uses a deep link route like `bottomsheetdemo://demos/native` so recording is one-step.
- The Remotion `FeatureScene` checks at runtime whether the matching recording exists — drop in or remove `.mp4` files freely.
