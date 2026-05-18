import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors, fonts } from '../theme';

type Props = { keyword: string; duration: number };

export const HookScene: React.FC<Props> = ({ keyword, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reveal = spring({ frame, fps, config: { damping: 14 } });
  const wipeWidth = interpolate(reveal, [0, 1], [0, 100], { extrapolateRight: 'clamp' });
  const lift = interpolate(frame, [duration - 12, duration], [0, -40], { extrapolateLeft: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 8, duration], [1, 0], { extrapolateLeft: 'clamp' });

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: fadeOut }}>
      <div
        style={{
          position: 'relative',
          transform: `translateY(${lift}px)`,
        }}
      >
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 220,
            fontWeight: 900,
            letterSpacing: -8,
            color: colors.textPrimary,
            lineHeight: 1,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <span style={{ visibility: 'hidden' }}>{keyword}</span>
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: `${wipeWidth}%`,
              overflow: 'hidden',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ color: colors.textPrimary }}>{keyword}</span>
          </div>
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: `${wipeWidth}%`,
              width: 8,
              height: '100%',
              backgroundColor: colors.accent,
              transform: 'translateX(-4px)',
              opacity: wipeWidth > 0 && wipeWidth < 100 ? 1 : 0,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
