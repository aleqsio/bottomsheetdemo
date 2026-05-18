import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors, fonts } from '../theme';

type Props = { command: string; duration: number };

export const InstallScene: React.FC<Props> = ({ command, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 18 } });
  const y = interpolate(enter, [0, 1], [40, 0]);
  const opacity = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 10, duration], [1, 0], { extrapolateLeft: 'clamp' });

  const caret = Math.floor(frame / 12) % 2 === 0;

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: fadeOut }}>
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 18,
          color: colors.accent,
          letterSpacing: 4,
          fontWeight: 700,
          marginBottom: 32,
          opacity,
          transform: `translateY(${y}px)`,
        }}
      >
        INSTALL
      </div>
      <div
        style={{
          backgroundColor: colors.codeBg,
          border: `1px solid ${colors.codeBorder}`,
          borderRadius: 22,
          padding: '36px 48px',
          fontFamily: fonts.mono,
          fontSize: 48,
          fontWeight: 600,
          color: colors.textPrimary,
          opacity,
          transform: `translateY(${y}px)`,
          display: 'flex',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <span style={{ color: colors.accent }}>$</span>
        <span>{command}</span>
        <span
          style={{
            display: 'inline-block',
            width: 18,
            height: 56,
            backgroundColor: colors.textPrimary,
            opacity: caret ? 0.85 : 0.1,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
