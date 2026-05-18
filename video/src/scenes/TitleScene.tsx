import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors, fonts } from '../theme';

type Props = { keyword: string; subtitle: string; duration: number };

export const TitleScene: React.FC<Props> = ({ keyword, subtitle, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 18 } });
  const titleY = interpolate(enter, [0, 1], [40, 0]);
  const titleOpacity = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: 'clamp' });

  const subEnter = spring({ frame: frame - 8, fps, config: { damping: 18 } });
  const subY = interpolate(subEnter, [0, 1], [20, 0]);
  const subOpacity = interpolate(frame, [8, 22], [0, 1], { extrapolateRight: 'clamp' });

  const fadeOut = interpolate(frame, [duration - 10, duration], [1, 0], { extrapolateLeft: 'clamp' });

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: fadeOut }}>
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: 7,
          backgroundColor: colors.accent,
          marginBottom: 36,
          transform: `scale(${enter})`,
        }}
      />
      <div
        style={{
          fontFamily: fonts.display,
          fontSize: 96,
          fontWeight: 800,
          color: colors.textPrimary,
          letterSpacing: -3,
          transform: `translateY(${titleY}px)`,
          opacity: titleOpacity,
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
          marginTop: 24,
          transform: `translateY(${subY}px)`,
          opacity: subOpacity,
          letterSpacing: 0.4,
        }}
      >
        {subtitle}
      </div>
    </AbsoluteFill>
  );
};
