import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BottomSheet } from '@swmansion/react-native-bottom-sheet';
import { ScreenBackground } from '../../components/ScreenBackground';
import { SheetSurface } from '../../components/SheetSurface';
import { colors, fonts, radius, screenAccents, spacing, typography } from '../../theme';

const a = screenAccents.position;

export default function PositionDemo() {
  const [position, setPosition] = useState(0);

  const progress = Math.min(1, Math.max(0, position / 500));
  const accentSize = 80 + progress * 200;
  const accentOpacity = 0.25 + progress * 0.55;

  return (
    <ScreenBackground
      title="Reactive UI."
      subtitle="onPositionChange streams the sheet's distance from the bottom — every frame. Tie any UI to the drag."
      accent="position"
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
              backgroundColor: a.main,
            },
          ]}
        />
        <View style={styles.readoutWrap}>
          <Text style={styles.readoutLabel}>height</Text>
          <Text style={styles.readout}>{Math.round(position)} pt</Text>
        </View>
      </View>

      <BottomSheet
        detents={[120, 'content']}
        index={0}
        onPositionChange={setPosition}
      >
        <SheetSurface handleColor={a.main}>
          <Text style={styles.label}>Sheet position</Text>
          <Text style={styles.heading}>Drive your UI</Text>
          <Text style={styles.body}>
            The background reacts to this sheet's position in real time. Use it
            to scale headers, fade hero images, animate maps — anything.
          </Text>

          <Text style={[styles.label, { marginTop: spacing.xl }]}>Use cases</Text>
          {[
            { k: 'Maps', v: 'shrink the map as the sheet expands' },
            { k: 'Players', v: 'morph mini-player into full art' },
            { k: 'Lists', v: 'fade the headline as users scroll up' },
            { k: 'Pickers', v: 'progressively reveal options' },
            { k: 'Sheets', v: 'parallax the hero behind the sheet' },
          ].map((row) => (
            <View key={row.k} style={styles.useRow}>
              <Text style={styles.useKey}>{row.k}</Text>
              <Text style={styles.useVal}>{row.v}</Text>
            </View>
          ))}

          <Text style={[styles.label, { marginTop: spacing.xl }]}>API</Text>
          <View style={styles.codeBlock}>
            <Text style={styles.codeLine}>onPositionChange</Text>
            <Text style={styles.codeMuted}>(position: number) =&gt; void</Text>
          </View>
        </SheetSurface>
      </BottomSheet>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 40,
  },
  dot: { position: 'absolute' },
  readoutWrap: { alignItems: 'center', gap: 4, marginTop: 90 },
  readoutLabel: { ...typography.caption, color: colors.textMuted },
  readout: {
    fontFamily: fonts.mono,
    color: colors.text,
    fontSize: 26,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  label: { ...typography.caption, color: a.main },
  heading: { ...typography.title, color: colors.text, marginTop: 4 },
  body: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.md,
    lineHeight: 22,
  },
  useRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  useKey: { ...typography.heading, color: colors.text, width: 92 },
  useVal: { ...typography.body, color: colors.textMuted, flex: 1, lineHeight: 22 },
  codeBlock: {
    marginTop: spacing.sm,
    backgroundColor: a.soft,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  codeLine: {
    fontFamily: fonts.mono,
    fontSize: 14,
    color: a.main,
    fontWeight: '700',
  },
  codeMuted: {
    fontFamily: fonts.mono,
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
});
