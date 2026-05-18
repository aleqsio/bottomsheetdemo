import { useState } from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { BottomSheet } from '@swmansion/react-native-bottom-sheet';
import { ScreenBackground } from '../../components/ScreenBackground';
import { SheetSurface } from '../../components/SheetSurface';
import { colors, radius, spacing, typography } from '../../theme';

export default function PositionDemo() {
  const [position, setPosition] = useState(0);
  const { height: screenH } = useWindowDimensions();

  const progress = Math.min(1, Math.max(0, position / (screenH * 0.7)));
  const accentSize = 80 + progress * 280;
  const accentOpacity = 0.15 + progress * 0.55;

  return (
    <ScreenBackground
      title="Reactive UI."
      subtitle="onPositionChange streams the sheet's distance from the bottom — every frame. Tie any UI to the drag."
      hint="Drag the sheet and watch the dot grow"
    >
      <View style={styles.stage}>
        <View
          style={[
            styles.dot,
            {
              width: accentSize,
              height: accentSize,
              borderRadius: accentSize / 2,
              opacity: accentOpacity,
            },
          ]}
        />
        <View style={styles.readoutWrap}>
          <Text style={styles.readoutLabel}>position</Text>
          <Text style={styles.readout}>{Math.round(position)} pt</Text>
          <Text style={styles.readoutLabel}>progress</Text>
          <Text style={styles.readout}>{Math.round(progress * 100)}%</Text>
        </View>
      </View>

      <BottomSheet
        detents={[120, 'content', 600]}
        index={0}
        onPositionChange={setPosition}
      >
        <SheetSurface>
          <Text style={styles.label}>Sheet position</Text>
          <Text style={styles.heading}>Drive your UI</Text>
          <Text style={styles.body}>
            The background reacts to this sheet's position in real time. Use it
            to scale headers, fade hero images, animate maps — anything.
          </Text>
        </SheetSurface>
      </BottomSheet>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    backgroundColor: colors.accent,
    position: 'absolute',
  },
  readoutWrap: { alignItems: 'center', gap: 4 },
  readoutLabel: { ...typography.caption, color: colors.textInverse, opacity: 0.5 },
  readout: {
    fontFamily: 'Menlo',
    color: colors.textInverse,
    fontSize: 26,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  label: { ...typography.caption, color: colors.accent },
  heading: { ...typography.title, color: colors.text, marginTop: 4 },
  body: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.md,
    lineHeight: 22,
  },
});
