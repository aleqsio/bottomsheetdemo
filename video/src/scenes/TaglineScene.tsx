import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors, fonts } from '../theme';

type Props = { lines: string[]; duration: number };

export const TaglineScene: React.FC<Props> = ({ lines, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeOut = interpolate(frame, [duration - 10, duration], [1, 0], { extrapolateLeft: 'clamp' });

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: fadeOut }}>
      <div style={{ textAlign: 'center' }}>
        {lines.map((line, i) => {
          const start = i * 6;
          const enter = spring({ frame: frame - start, fps, config: { damping: 16 } });
          const y = interpolate(enter, [0, 1], [40, 0]);
          const opacity = interpolate(frame - start, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const isLast = i === lines.length - 1;
          return (
            <div
              key={i}
              style={{
                fontFamily: fonts.display,
                fontSize: 120,
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: -4,
                color: isLast ? colors.accent : colors.textPrimary,
                opacity,
                transform: `translateY(${y}px)`,
              }}
            >
              {line}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
