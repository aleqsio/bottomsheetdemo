/**
 * Software Mansion brand theme for the showcase video.
 * Mirrors `demo-app/theme/index.ts`.
 */

export const colors = {
  bg: '#FFFFFF',
  bgMuted: '#F4F5F9',
  surface: '#FFFFFF',
  primaryBlue: '#001A72',
  accent: '#FFD61E',      // Brand Yellow 100 (default)
  accentSoft: '#FFF1B2',  // Brand Yellow 40
  textPrimary: '#001A72', // primary blue on white
  textInverse: '#FFFFFF',
  textMuted: '#6676A5',   // SWM blue 60
  codeBg: '#F4F5F9',
  codeBorder: 'rgba(0,26,114,0.08)',
};

/** Per-screen accents — mirror the demo app. */
export const sceneAccents: Record<string, { main: string; soft: string; onAccent: string }> = {
  native:       { main: '#FF6259', soft: '#FFEDF0', onAccent: '#FFFFFF' },
  content:      { main: '#57B495', soft: '#EBFCF7', onAccent: '#FFFFFF' },
  modal:        { main: '#38ACDD', soft: '#E1F3FA', onAccent: '#FFFFFF' },
  scroll:       { main: '#FFD61E', soft: '#FFFAE1', onAccent: '#001A72' },
  position:     { main: '#001A72', soft: '#E6E8F0', onAccent: '#FFFFFF' },
  programmatic: { main: '#FA7F7C', soft: '#FFEDF0', onAccent: '#FFFFFF' },
};

export const fonts = {
  display: '"Aeonik", -apple-system, BlinkMacSystemFont, "Inter", "Helvetica Neue", sans-serif',
  mono: '"JetBrains Mono", "SF Mono", Menlo, Monaco, monospace',
};

export const FPS = 30;

export type SceneSpec = {
  id: string;
  durationInFrames: number;
  keyword: string;
  subtitle?: string;
  recording?: string;
};

const sec = (s: number) => Math.round(s * FPS);

export const TIMELINE: SceneSpec[] = [
  { id: 'hook', durationInFrames: sec(3), keyword: 'BOTTOM SHEETS.' },
  { id: 'title', durationInFrames: sec(4), keyword: 'react-native-bottom-sheet', subtitle: 'by Software Mansion' },
  { id: 'tagline', durationInFrames: sec(4), keyword: 'NATIVE.\nCOMPOSABLE.\nPRODUCTION-READY.' },
  { id: 'native', durationInFrames: sec(10), keyword: 'NATIVE PERFORMANCE', subtitle: 'Drag & snap on the UI thread', recording: 'native.mp4' },
  { id: 'content', durationInFrames: sec(10), keyword: 'CONTENT-BASED SIZING', subtitle: "detents: ['content']", recording: 'content.mp4' },
  { id: 'modal', durationInFrames: sec(10), keyword: 'INLINE + MODAL', subtitle: 'Two components, one API', recording: 'modal.mp4' },
  { id: 'scroll', durationInFrames: sec(10), keyword: 'SCROLL NEGOTIATION', subtitle: 'Lists inside sheets, sorted', recording: 'scroll.mp4' },
  { id: 'position', durationInFrames: sec(10), keyword: 'POSITION TRACKING', subtitle: 'Drive UI from sheet position', recording: 'position.mp4' },
  { id: 'programmatic', durationInFrames: sec(8), keyword: 'PROGRAMMATIC DETENTS', subtitle: 'Snap points only code can reach', recording: 'programmatic.mp4' },
  { id: 'install', durationInFrames: sec(4), keyword: 'npm i @swmansion/react-native-bottom-sheet' },
  { id: 'outro', durationInFrames: sec(2), keyword: 'github.com/software-mansion-labs/react-native-bottom-sheet' },
];

export const TOTAL_FRAMES = TIMELINE.reduce((acc, s) => acc + s.durationInFrames, 0);
