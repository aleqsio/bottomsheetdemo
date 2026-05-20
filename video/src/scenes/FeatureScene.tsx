import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  Video,
  getStaticFiles,
} from 'remotion';
import { colors, fonts, sceneAccents } from '../theme';

const recordingExists = (name: string): boolean => {
  try {
    const files = getStaticFiles();
    return files.some((f) => f.name === `recordings/${name}`);
  } catch {
    return false;
  }
};

type Props = {
  sceneId: string;
  keyword: string;
  subtitle: string;
  recording?: string;
  duration: number;
};

export const FeatureScene: React.FC<Props> = ({ sceneId, keyword, subtitle, recording, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const a = sceneAccents[sceneId] ?? { main: colors.accent, soft: colors.accentSoft, onAccent: colors.primaryBlue };

  const enter = spring({ frame, fps, config: { damping: 18 } });
  const exit = interpolate(frame, [duration - 10, duration], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const keywordY = interpolate(enter, [0, 1], [60, 0]);
  const keywordOpacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' }) * (1 - exit);

  const subY = interpolate(enter, [0, 1], [30, 0]);
  const subOpacity = interpolate(frame, [8, 22], [0, 1], { extrapolateRight: 'clamp' }) * (1 - exit);

  const phoneX = interpolate(enter, [0, 1], [120, 0]);
  const phoneOpacity = interpolate(frame, [4, 20], [0, 1], { extrapolateRight: 'clamp' }) * (1 - exit);

  return (
    <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', padding: '0 120px' }}>
      {/* Background accent blob */}
      <div
        style={{
          position: 'absolute',
          top: -120,
          right: -120,
          width: 480,
          height: 480,
          borderRadius: 240,
          backgroundColor: a.main,
          opacity: 0.14,
        }}
      />

      {/* Left: text */}
      <div style={{ flex: 1, maxWidth: 900, position: 'relative' }}>
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize: 16,
            color: a.main,
            letterSpacing: 4,
            fontWeight: 700,
            marginBottom: 24,
            opacity: keywordOpacity,
            transform: `translateY(${keywordY}px)`,
          }}
        >
          FEATURE
        </div>
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 110,
            fontWeight: 700,
            color: colors.primaryBlue,
            letterSpacing: -3,
            lineHeight: 1,
            opacity: keywordOpacity,
            transform: `translateY(${keywordY}px)`,
          }}
        >
          {keyword}
        </div>
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 28,
            fontWeight: 500,
            color: colors.textMuted,
            marginTop: 32,
            maxWidth: 720,
            lineHeight: 1.3,
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Right: phone */}
      <div
        style={{
          width: 560,
          opacity: phoneOpacity,
          transform: `translateX(${phoneX}px)`,
        }}
      >
        <PhoneFrame recording={recording} accent={a.main} />
      </div>
    </AbsoluteFill>
  );
};

const PHONE_W = 480;
const PHONE_H = 980;
const BEZEL = 14;

const PhoneFrame: React.FC<{ recording?: string; accent: string }> = ({ recording, accent }) => {
  return (
    <div
      style={{
        width: PHONE_W,
        height: PHONE_H,
        borderRadius: 64,
        background: 'linear-gradient(160deg, #2A2A35, #14141B)',
        padding: BEZEL,
        boxShadow:
          '0 60px 120px rgba(0, 26, 114, 0.20), 0 0 0 1px rgba(0,26,114,0.06) inset',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 50,
          overflow: 'hidden',
          backgroundColor: colors.bg,
          position: 'relative',
        }}
      >
        {recording ? (
          <RecordingOrPlaceholder src={recording} accent={accent} />
        ) : (
          <Placeholder accent={accent} />
        )}
        {/* notch */}
        <div
          style={{
            position: 'absolute',
            top: 18,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 130,
            height: 36,
            borderRadius: 18,
            backgroundColor: '#000',
          }}
        />
      </div>
    </div>
  );
};

const RecordingOrPlaceholder: React.FC<{ src: string; accent: string }> = ({ src, accent }) => {
  if (!recordingExists(src)) {
    return <Placeholder hint={src} accent={accent} />;
  }
  return (
    <Video
      src={staticFile(`recordings/${src}`)}
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      muted
      loop
    />
  );
};

const Placeholder: React.FC<{ hint?: string; accent: string }> = ({ hint, accent }) => (
  <div
    style={{
      width: '100%',
      height: '100%',
      backgroundColor: colors.bgMuted,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: 12,
    }}
  >
    <div
      style={{
        fontFamily: fonts.mono,
        fontSize: 14,
        color: colors.textMuted,
        textAlign: 'center',
      }}
    >
      [ recording placeholder ]
    </div>
    {hint && (
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 12,
          color: accent,
        }}
      >
        public/recordings/{hint}
      </div>
    )}
  </div>
);
