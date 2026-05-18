import { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { BottomSheet } from '@swmansion/react-native-bottom-sheet';
import { ScreenBackground } from '../../components/ScreenBackground';
import { SheetSurface } from '../../components/SheetSurface';
import { colors, radius, spacing, typography } from '../../theme';

const lines = [
  'Espresso, double shot.',
  'Oat milk, lightly steamed.',
  'Pinch of cinnamon on top.',
  'Two slices of sourdough.',
  'A tiny square of dark chocolate.',
  'Sparkling water, no ice.',
  'A second espresso, because mornings.',
  'One more line for measure.',
];

export default function ContentDemo() {
  const [count, setCount] = useState(2);

  return (
    <ScreenBackground
      title="Sized to fit."
      subtitle={"Set a detent to 'content' and the sheet measures itself — no fixed heights, no off-by-one."}
      hint="Tap + to add a line and watch the sheet grow"
    >
      <View style={styles.controls}>
        <Pressable style={styles.btn} onPress={() => setCount((c) => Math.max(1, c - 1))}>
          <Text style={styles.btnText}>−</Text>
        </Pressable>
        <Text style={styles.counter}>{count} item{count === 1 ? '' : 's'}</Text>
        <Pressable
          style={styles.btn}
          onPress={() => setCount((c) => Math.min(lines.length, c + 1))}
        >
          <Text style={styles.btnText}>+</Text>
        </Pressable>
      </View>

      <BottomSheet detents={['content']} index={0}>
        <SheetSurface>
          <Text style={styles.label}>Order</Text>
          <Text style={styles.heading}>Morning routine</Text>
          {lines.slice(0, count).map((line, i) => (
            <View key={i} style={styles.row}>
              <Text style={styles.bullet}>·</Text>
              <Text style={styles.line}>{line}</Text>
            </View>
          ))}
          <Pressable style={styles.cta}>
            <Text style={styles.ctaText}>Confirm order</Text>
          </Pressable>
        </SheetSurface>
      </BottomSheet>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    marginTop: spacing.xl,
  },
  btn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.bgElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  btnText: { color: colors.textInverse, fontSize: 28, fontWeight: '300' },
  counter: {
    color: colors.textInverse,
    fontSize: 22,
    fontWeight: '600',
    minWidth: 100,
    textAlign: 'center',
  },
  label: { ...typography.caption, color: colors.accent },
  heading: { ...typography.title, color: colors.text, marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 10 },
  bullet: {
    color: colors.accent,
    fontSize: 22,
    lineHeight: 22,
    marginRight: 10,
    width: 10,
  },
  line: { ...typography.body, color: colors.text, flex: 1, lineHeight: 22 },
  cta: {
    marginTop: spacing.lg,
    backgroundColor: colors.text,
    paddingVertical: 14,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  ctaText: { color: colors.surface, fontWeight: '700', fontSize: 16 },
});
