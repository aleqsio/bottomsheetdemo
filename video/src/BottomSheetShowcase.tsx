import { AbsoluteFill, Audio, Sequence, useVideoConfig } from 'remotion';
import { TIMELINE, colors } from './theme';
import { HookScene } from './scenes/HookScene';
import { TitleScene } from './scenes/TitleScene';
import { TaglineScene } from './scenes/TaglineScene';
import { FeatureScene } from './scenes/FeatureScene';
import { InstallScene } from './scenes/InstallScene';
import { OutroScene } from './scenes/OutroScene';

export const BottomSheetShowcase: React.FC = () => {
  useVideoConfig();
  let from = 0;
  const sceneEls: React.ReactNode[] = [];

  for (const scene of TIMELINE) {
    let inner: React.ReactNode;
    switch (scene.id) {
      case 'hook':
        inner = <HookScene keyword={scene.keyword} duration={scene.durationInFrames} />;
        break;
      case 'title':
        inner = <TitleScene keyword={scene.keyword} subtitle={scene.subtitle!} duration={scene.durationInFrames} />;
        break;
      case 'tagline':
        inner = <TaglineScene lines={scene.keyword.split('\n')} duration={scene.durationInFrames} />;
        break;
      case 'install':
        inner = <InstallScene command={scene.keyword} duration={scene.durationInFrames} />;
        break;
      case 'outro':
        inner = <OutroScene url={scene.keyword} duration={scene.durationInFrames} />;
        break;
      default:
        inner = (
          <FeatureScene
            sceneId={scene.id}
            keyword={scene.keyword}
            subtitle={scene.subtitle!}
            recording={scene.recording}
            duration={scene.durationInFrames}
          />
        );
    }

    sceneEls.push(
      <Sequence key={scene.id} from={from} durationInFrames={scene.durationInFrames}>
        {inner}
      </Sequence>
    );
    from += scene.durationInFrames;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <Grid />
      {sceneEls}
    </AbsoluteFill>
  );
};

const Grid: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundImage:
        'radial-gradient(rgba(0,26,114,0.06) 1px, transparent 1px)',
      backgroundSize: '48px 48px',
      opacity: 0.7,
    }}
  />
);
