import { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { BottomSheet } from '@swmansion/react-native-bottom-sheet';
import { ScreenBackground } from '../../components/ScreenBackground';
import { colors, radius, screenAccents, shadows, spacing, typography } from '../../theme';

const a = screenAccents.scroll;

const tracks = [
  { id: '1', title: 'Lost in Yesterday', artist: 'Tame Impala', duration: '5:13' },
  { id: '2', title: 'Borderline', artist: 'Tame Impala', duration: '3:57' },
  { id: '3', title: 'Breathe Deeper', artist: 'Tame Impala', duration: '6:23' },
  { id: '4', title: 'Posthumous Forgiveness', artist: 'Tame Impala', duration: '6:05' },
  { id: '5', title: 'It Might Be Time', artist: 'Tame Impala', duration: '4:36' },
  { id: '6', title: 'Glimmer', artist: 'Tame Impala', duration: '2:01' },
  { id: '7', title: 'Tomorrow’s Dust', artist: 'Tame Impala', duration: '4:23' },
  { id: '8', title: 'On Track', artist: 'Tame Impala', duration: '4:34' },
  { id: '9', title: 'Is It True', artist: 'Tame Impala', duration: '4:01' },
  { id: '10', title: 'One More Year', artist: 'Tame Impala', duration: '3:51' },
  { id: '11', title: 'Patience', artist: 'Tame Impala', duration: '5:43' },
  { id: '12', title: 'Disciples', artist: 'Tame Impala', duration: '1:48' },
  { id: '13', title: 'Eventually', artist: 'Tame Impala', duration: '5:18' },
  { id: '14', title: 'Yes I’m Changing', artist: 'Tame Impala', duration: '5:24' },
];

export default function ScrollDemo() {
  const [index, setIndex] = useState(1);

  return (
    <ScreenBackground
      title="Scrolls inside."
      subtitle="Drag the sheet up; once it's open, the list takes over. The sheet only takes the gesture back when the list is at the top."
      accent="scroll"
    >
      <View style={styles.heroWrap}>
        <Text style={styles.heroEyebrow}>Now playing</Text>
        <Text style={styles.heroTitle}>The Slow Rush</Text>
        <Text style={styles.heroMeta}>Tame Impala · 2020 · 14 tracks</Text>
      </View>

      <BottomSheet detents={[150, 'content']} index={index} onIndexChange={setIndex}>
        <View style={styles.surface}>
          <View style={styles.handle} />
          <Text style={styles.label}>Tracklist</Text>
          <FlatList
            data={tracks}
            keyExtractor={(t) => t.id}
            style={styles.list}
            renderItem={({ item, index: i }) => (
              <View style={styles.track}>
                <Text style={styles.trackNum}>{String(i + 1).padStart(2, '0')}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.trackTitle}>{item.title}</Text>
                  <Text style={styles.trackArtist}>{item.artist}</Text>
                </View>
                <Text style={styles.trackDur}>{item.duration}</Text>
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 40 }}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </BottomSheet>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  heroWrap: { paddingHorizontal: spacing.xl, marginTop: spacing.lg },
  heroEyebrow: { ...typography.caption, color: a.main },
  heroTitle: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.6,
    marginTop: spacing.sm,
  },
  heroMeta: { color: colors.textMuted, marginTop: 4, fontSize: 13 },
  surface: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingTop: 10,
    paddingHorizontal: 20,
    ...shadows.sheet,
  },
  list: { height: 620 },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: a.main,
    marginBottom: 14,
  },
  label: { ...typography.caption, color: a.main, marginBottom: spacing.md },
  track: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  trackNum: {
    ...typography.caption,
    color: colors.textMuted,
    width: 36,
  },
  trackTitle: { ...typography.heading, color: colors.text },
  trackArtist: { ...typography.body, color: colors.textMuted, fontSize: 13 },
  trackDur: {
    ...typography.body,
    color: colors.textMuted,
    fontVariant: ['tabular-nums'],
  },
});
