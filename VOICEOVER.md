# Voiceover script — react-native-bottom-sheet showcase

Total runtime **~75 seconds** @ 30fps.
Tone: confident, factual, no marketing fluff. Short sentences. Quiet between scenes.
Aim for ~150 wpm — leaves breathing room around the keywords.

The "On screen" column shows exactly what's visible during the scene so the VO
can sync to it. Lines after the bar (`|`) are alternates — pick what reads best.

---

## 1 · Hook · 0:00–0:03

**On screen:** `BOTTOM SHEETS.`

> Bottom sheets.

---

## 2 · Title · 0:03–0:07

**On screen:** `react-native-bottom-sheet` · "by Software Mansion"

> Meet react-native-bottom-sheet — from Software Mansion.

| New native sheets for React Native, from Software Mansion.

---

## 3 · Tagline · 0:07–0:11

**On screen:**
```
NATIVE.
COMPOSABLE.
PRODUCTION-READY.
```

> Native. Composable. Production-ready.

(Pause for half a beat between each word — they snap in one at a time.)

---

## 4 · Native performance · 0:11–0:21

**On screen:** `NATIVE PERFORMANCE` · "Drag & snap on the UI thread"
**Demo:** drag the ticket sheet between snap points.

> A real native sheet. Drag and snap run on the UI thread — no JS jank, no dropped frames.

| Real native sheets. Drag, snap, settle — all on the UI thread.

---

## 5 · Content-based sizing · 0:21–0:31

**On screen:** `CONTENT-BASED SIZING` · `detents: ['content']`
**Demo:** tap + / − to add and remove lines; sheet grows.

> Tell it the detent is `content`, and the sheet measures itself. No fixed heights, no off-by-one.

| Set one detent to `content`. The sheet sizes itself — exactly the height it needs.

---

## 6 · Inline + Modal · 0:31–0:41

**On screen:** `INLINE + MODAL` · "Two components, one API"
**Demo:** flip the segmented control between Inline and Modal.

> Inline when the sheet IS the screen. Modal when it floats above. Same API, both ways.

| Two components. Inline lives in the layout, modal lifts above it. The props are identical.

---

## 7 · Scroll negotiation · 0:41–0:51

**On screen:** `SCROLL NEGOTIATION` · "Lists inside sheets, sorted"
**Demo:** drag the sheet up, scroll the tracklist, drag back down.

> Put a list inside. The sheet knows. Drag up to expand — once it's open, the list takes the gesture.

| Lists inside sheets, sorted. The sheet hands the gesture off to the list, and takes it back at the top.

---

## 8 · Position tracking · 0:51–1:01

**On screen:** `POSITION TRACKING` · "Drive UI from sheet position"
**Demo:** drag the sheet; the background circle scales with `onPositionChange`.

> Stream the sheet's height every frame. Drive maps, headers, hero images — anything that should react to the drag.

| `onPositionChange` fires every frame. Tie any UI you want to the sheet's position.

---

## 9 · Programmatic detents · 1:01–1:09

**On screen:** `PROGRAMMATIC DETENTS` · "Snap points only code can reach"
**Demo:** tap Peek / Middle / Reveal; the third one is unreachable by drag.

> Some snap points should only be reached from code. Mark them programmatic — set the index, and the sheet snaps there.

| A programmatic detent. The user can't drag to it. Your code can.

---

## 10 · Install · 1:09–1:13

**On screen:** `$ npm i @swmansion/react-native-bottom-sheet`

> One install.

| Just install it.

---

## 11 · Outro · 1:13–1:15

**On screen:** Software Mansion · `github.com/software-mansion-labs/react-native-bottom-sheet`

> Software Mansion. Find it on GitHub.

| react-native-bottom-sheet, by Software Mansion. On GitHub now.

---

## Notes for the recording session

- Lines 4–9 each ride a 10-second feature scene — there's room for one full
  sentence and a half-beat of silence. Don't rush.
- The Install line (10) hits as the terminal box pops in. Land "One install." on
  the cursor blink — about 1 second into the scene.
- Outro is only 2 seconds. Read it tight, no pause.
- If a line feels long, drop the alternate. Brevity reads as confidence here.
