import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors, fonts } from '../theme';

type Props = { url: string; duration: number };

export const OutroScene: React.FC<Props> = ({ url, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 18 } });
  const y = interpolate(enter, [0, 1], [30, 0]);
  const opacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 8, duration], [1, 0], { extrapolateLeft: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          opacity,
          transform: `translateY(${y}px)`,
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: 7,
            backgroundColor: colors.accent,
          }}
        />
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 32,
            fontWeight: 700,
            color: colors.textPrimary,
          }}
        >
          Software Mansion
        </div>
      </div>
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 22,
          color: colors.textMuted,
          marginTop: 28,
          opacity,
          transform: `translateY(${y}px)`,
        }}
      >
        {url}
      </div>
    </AbsoluteFill>
  );
};
