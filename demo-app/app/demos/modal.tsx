import { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { BottomSheet, ModalBottomSheet } from '@swmansion/react-native-bottom-sheet';
import { ScreenBackground } from '../../components/ScreenBackground';
import { SheetSurface } from '../../components/SheetSurface';
import { colors, fonts, radius, screenAccents, spacing, typography } from '../../theme';

const a = screenAccents.modal;

export default function ModalDemo() {
  const [mode, setMode] = useState<'inline' | 'modal'>('inline');
  const [inlineIndex, setInlineIndex] = useState(1);
  const [modalIndex, setModalIndex] = useState(0);

  return (
    <ScreenBackground
      title="Inline or modal."
      subtitle="Same API. Pick the variant the moment calls for."
      accent="modal"
    >
      <View style={styles.segment}>
        <Pressable
          onPress={() => {
            setMode('inline');
            setModalIndex(0);
          }}
          style={[styles.segmentItem, mode === 'inline' && styles.segmentItemActive]}
        >
          <Text style={[styles.segmentText, mode === 'inline' && styles.segmentTextActive]}>
            Inline
          </Text>
        </Pressable>
        <Pressable
          onPress={() => {
            setMode('modal');
            setModalIndex(1);
          }}
          style={[styles.segmentItem, mode === 'modal' && styles.segmentItemActive]}
        >
          <Text style={[styles.segmentText, mode === 'modal' && styles.segmentTextActive]}>
            Modal
          </Text>
        </Pressable>
      </View>

      <View style={styles.captionWrap}>
        <Text style={styles.caption}>
          {mode === 'inline'
            ? '<BottomSheet /> · lives inside the screen'
            : '<ModalBottomSheet /> · presented above with a scrim'}
        </Text>
      </View>

      {mode === 'inline' && (
        <BottomSheet detents={[120, 'content']} index={inlineIndex} onIndexChange={setInlineIndex}>
          <SheetSurface handleColor={a.main}>
            <Text style={styles.label}>Inline</Text>
            <Text style={styles.heading}>Coexists with the screen</Text>
            <Text style={styles.body}>
              An inline sheet flows with the layout. Great when the sheet is the
              primary surface — maps, players, pickers.
            </Text>
          </SheetSurface>
        </BottomSheet>
      )}

      <ModalBottomSheet
        detents={[0, 'content']}
        index={modalIndex}
        onIndexChange={setModalIndex}
        scrimColor="rgba(0,26,114,0.45)"
      >
        <SheetSurface handleColor={a.main}>
          <Text style={styles.label}>Modal</Text>
          <Text style={styles.heading}>Lifts above everything</Text>
          <Text style={styles.body}>
            A modal sheet floats over the current UI with a scrim. Perfect for
            focused, blocking interactions.
          </Text>
          <Pressable style={styles.cta} onPress={() => { setMode('inline'); setModalIndex(0); }}>
            <Text style={styles.ctaText}>Dismiss</Text>
          </Pressable>
        </SheetSurface>
      </ModalBottomSheet>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  segment: {
    flexDirection: 'row',
    alignSelf: 'center',
    backgroundColor: a.soft,
    borderRadius: radius.pill,
    padding: 4,
    marginTop: spacing.xl,
    borderWidth: 1,
    borderColor: colors.borderMuted,
  },
  segmentItem: {
    paddingHorizontal: 28,
    paddingVertical: 10,
    borderRadius: radius.pill,
  },
  segmentItemActive: { backgroundColor: a.main },
  segmentText: { color: a.main, fontWeight: '600', fontFamily: fonts.medium },
  segmentTextActive: { color: a.onAccent },
  captionWrap: { alignItems: 'center', marginTop: spacing.lg },
  caption: {
    fontFamily: fonts.mono,
    color: colors.textMuted,
    fontSize: 12,
  },
  label: { ...typography.caption, color: a.main },
  heading: { ...typography.title, color: colors.text, marginTop: 4 },
  body: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.md,
    lineHeight: 22,
  },
  cta: {
    marginTop: spacing.lg,
    backgroundColor: a.main,
    paddingVertical: 14,
    borderRadius: radius.pill,
    alignItems: 'center',
  },
  ctaText: { color: a.onAccent, fontWeight: '700', fontSize: 16 },
});
