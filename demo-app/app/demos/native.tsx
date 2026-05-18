import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { BottomSheet } from '@swmansion/react-native-bottom-sheet';
import { ScreenBackground } from '../../components/ScreenBackground';
import { SheetSurface } from '../../components/SheetSurface';
import { colors, radius, spacing, typography } from '../../theme';

const detents = [120, 240, 'content'] as const;

export default function NativeDemo() {
  const [index, setIndex] = useState(1);

  return (
    <ScreenBackground
      title="Drag me."
      subtitle="A real native sheet — driven by gestures on the UI thread."
      hint="Drag the sheet between snap points"
    >
      <View style={styles.heroWrap}>
        <View style={styles.heroCard}>
          <Text style={styles.heroEyebrow}>Concert</Text>
          <Text style={styles.heroTitle}>Tame Impala</Text>
          <Text style={styles.heroMeta}>Fri · Lost Highway Arena · 8:00 PM</Text>
        </View>
      </View>

      <BottomSheet
        detents={detents as any}
        index={index}
        onIndexChange={setIndex}
      >
        <SheetSurface>
          <Text style={styles.label}>Ticket details</Text>
          <Text style={styles.heading}>General admission</Text>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.colLabel}>Section</Text>
              <Text style={styles.colValue}>Floor B</Text>
            </View>
            <View style={styles.col}>
              <Text style={styles.colLabel}>Doors</Text>
              <Text style={styles.colValue}>7:00 PM</Text>
            </View>
            <View style={styles.col}>
              <Text style={styles.colLabel}>Seat</Text>
              <Text style={styles.colValue}>Standing</Text>
            </View>
          </View>
          <Text style={styles.body}>
            Drag this sheet between three snap points. Every position is handled
            natively — no JS thread jank, no dropped frames.
          </Text>
          <Pressable style={styles.cta}>
            <Text style={styles.ctaText}>Buy ticket · $58</Text>
          </Pressable>
        </SheetSurface>
      </BottomSheet>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  heroWrap: { paddingHorizontal: spacing.xl, marginTop: spacing.lg },
  heroCard: {
    backgroundColor: colors.bgElevated,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  heroEyebrow: { ...typography.caption, color: colors.accent },
  heroTitle: {
    color: colors.textInverse,
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginTop: spacing.sm,
  },
  heroMeta: { color: colors.textInverse, opacity: 0.55, marginTop: 4, fontSize: 13 },
  label: { ...typography.caption, color: colors.accent, marginBottom: 6 },
  heading: { ...typography.title, color: colors.text },
  row: { flexDirection: 'row', marginTop: spacing.lg, gap: spacing.lg },
  col: { flex: 1 },
  colLabel: { ...typography.caption, color: colors.textMuted },
  colValue: { ...typography.heading, color: colors.text, marginTop: 2 },
  body: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.lg,
    lineHeight: 22,
  },
  cta: {
    marginTop: spacing.lg,
    backgroundColor: colors.text,
    paddingVertical: 14,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  ctaText: { color: colors.surface, fontWeight: '700', fontSize: 16 },
});
