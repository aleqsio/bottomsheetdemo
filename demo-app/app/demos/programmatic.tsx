import { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { BottomSheet, programmatic } from '@swmansion/react-native-bottom-sheet';
import { ScreenBackground } from '../../components/ScreenBackground';
import { SheetSurface } from '../../components/SheetSurface';
import { colors, radius, spacing, typography } from '../../theme';

const detents = [120, 'content', programmatic(720)] as const;

const stops = [
  { index: 0, label: 'Peek', sub: '120 pt' },
  { index: 1, label: 'Content', sub: "'content'" },
  { index: 2, label: 'Fullscreen', sub: 'programmatic(720)' },
];

export default function ProgrammaticDemo() {
  const [index, setIndex] = useState(1);

  return (
    <ScreenBackground
      title="Code-only detents."
      subtitle="Mark a snap point as programmatic — users can't drag to it, but you can snap there with a single line."
      hint="Tap a stop to snap there"
    >
      <View style={styles.buttons}>
        {stops.map((s) => (
          <Pressable
            key={s.index}
            onPress={() => setIndex(s.index)}
            style={[styles.btn, index === s.index && styles.btnActive]}
          >
            <Text style={[styles.btnLabel, index === s.index && styles.btnLabelActive]}>
              {s.label}
            </Text>
            <Text style={[styles.btnSub, index === s.index && styles.btnSubActive]}>
              {s.sub}
            </Text>
          </Pressable>
        ))}
      </View>

      <BottomSheet detents={detents as any} index={index} onIndexChange={setIndex}>
        <SheetSurface>
          <Text style={styles.label}>Programmatic detent</Text>
          <Text style={styles.heading}>Try to drag here</Text>
          <Text style={styles.body}>
            You can't reach the fullscreen detent by dragging — gestures stop at
            the regular ones. Tap "Fullscreen" above to programmatically snap
            here.
          </Text>
          <View style={styles.codeBlock}>
            <Text style={styles.codeKey}>detents</Text>
            <Text style={styles.codeVal}>{`[120, 'content', programmatic(720)]`}</Text>
          </View>
        </SheetSurface>
      </BottomSheet>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  buttons: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xl,
  },
  btn: {
    flex: 1,
    backgroundColor: colors.bgElevated,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
  },
  btnActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  btnLabel: { color: colors.textInverse, fontWeight: '700', fontSize: 14 },
  btnLabelActive: { color: '#0B0B12' },
  btnSub: {
    fontFamily: 'Menlo',
    color: colors.textInverse,
    opacity: 0.55,
    fontSize: 10,
    marginTop: 2,
  },
  btnSubActive: { color: '#0B0B12', opacity: 0.75 },
  label: { ...typography.caption, color: colors.accent },
  heading: { ...typography.title, color: colors.text, marginTop: 4 },
  body: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.md,
    lineHeight: 22,
  },
  codeBlock: {
    marginTop: spacing.lg,
    backgroundColor: '#F4F4F7',
    borderRadius: radius.md,
    padding: spacing.md,
  },
  codeKey: {
    fontFamily: 'Menlo',
    fontSize: 11,
    color: colors.accent,
    fontWeight: '700',
  },
  codeVal: {
    fontFamily: 'Menlo',
    fontSize: 13,
    color: colors.text,
    marginTop: 4,
  },
});
