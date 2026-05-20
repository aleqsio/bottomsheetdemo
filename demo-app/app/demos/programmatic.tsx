import { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { BottomSheet, programmatic } from '@swmansion/react-native-bottom-sheet';
import { ScreenBackground } from '../../components/ScreenBackground';
import { SheetSurface } from '../../components/SheetSurface';
import { colors, fonts, radius, screenAccents, spacing, typography } from '../../theme';

const a = screenAccents.programmatic;

const detents = [120, 300, programmatic('content')] as const;

const stops = [
  { index: 0, label: 'Peek', sub: '120 pt' },
  { index: 1, label: 'Middle', sub: '300 pt' },
  { index: 2, label: 'Reveal', sub: "programmatic('content')" },
];

export default function ProgrammaticDemo() {
  const [index, setIndex] = useState(1);

  return (
    <ScreenBackground
      title="Code-only detents."
      subtitle="Mark a snap point as programmatic — users can't drag to it, but you can snap there with a single line."
      accent="programmatic"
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
        <SheetSurface handleColor={a.main}>
          <Text style={styles.label}>Programmatic detent</Text>
          <Text style={styles.heading}>Try to drag here</Text>
          <Text style={styles.body}>
            Drag stops at the middle detent — that's all the user can reach.
            Tap "Reveal" above to programmatically snap to the full content.
          </Text>
          <View style={styles.codeBlock}>
            <Text style={styles.codeKey}>detents</Text>
            <Text style={styles.codeVal}>{`[120, 300, programmatic('content')]`}</Text>
          </View>

          <Text style={[styles.label, { marginTop: spacing.xl }]}>Notes</Text>
          {[
            'A programmatic detent never appears in the natural drag range.',
            'It still participates in `index` — set it from code to snap.',
            'Great for "show details" or "expand to map" actions.',
            'Combine with `onSettle` to react after the snap completes.',
            'Pair with `programmatic("content")` for code-only fits.',
          ].map((note, i) => (
            <View key={i} style={styles.note}>
              <Text style={styles.noteBullet}>·</Text>
              <Text style={styles.noteText}>{note}</Text>
            </View>
          ))}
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
    backgroundColor: a.soft,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderMuted,
    alignItems: 'center',
  },
  btnActive: { backgroundColor: a.main, borderColor: a.main },
  btnLabel: { color: a.main, fontWeight: '700', fontSize: 14, fontFamily: fonts.bold },
  btnLabelActive: { color: a.onAccent },
  btnSub: {
    fontFamily: fonts.mono,
    color: colors.textMuted,
    fontSize: 10,
    marginTop: 2,
  },
  btnSubActive: { color: a.onAccent, opacity: 0.85 },
  label: { ...typography.caption, color: a.main },
  heading: { ...typography.title, color: colors.text, marginTop: 4 },
  body: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.md,
    lineHeight: 22,
  },
  codeBlock: {
    marginTop: spacing.lg,
    backgroundColor: a.soft,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  codeKey: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: a.main,
    fontWeight: '700',
  },
  codeVal: {
    fontFamily: fonts.mono,
    fontSize: 13,
    color: colors.text,
    marginTop: 4,
  },
  note: { flexDirection: 'row', marginTop: 10, alignItems: 'flex-start' },
  noteBullet: {
    color: a.main,
    fontSize: 20,
    lineHeight: 20,
    marginRight: 10,
    width: 10,
  },
  noteText: { ...typography.body, color: colors.text, flex: 1, lineHeight: 22 },
});
