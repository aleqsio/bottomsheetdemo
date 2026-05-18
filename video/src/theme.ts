export const colors = {
  bg: '#0B0B12',
  bgElevated: '#15151F',
  accent: '#FF5E60',
  textPrimary: '#FFFFFF',
  textMuted: 'rgba(255,255,255,0.55)',
  codeBg: '#15151F',
  codeBorder: 'rgba(255,255,255,0.08)',
};

export const fonts = {
  display: '"Inter", "Helvetica Neue", system-ui, sans-serif',
  mono: '"JetBrains Mono", "SF Mono", Menlo, monospace',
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
