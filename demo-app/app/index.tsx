import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScreenAccent,
  colors,
  fonts,
  radius,
  screenAccents,
  spacing,
  typography,
} from '../theme';

const demos: ReadonlyArray<{
  href: `/demos/${ScreenAccent}`;
  accent: ScreenAccent;
  label: string;
  tag: string;
  desc: string;
}> = [
  { href: '/demos/native', accent: 'native', label: 'Native performance', tag: '01', desc: 'Buttery drag & snap' },
  { href: '/demos/content', accent: 'content', label: 'Content sizing', tag: '02', desc: 'Detents auto-fit your content' },
  { href: '/demos/modal', accent: 'modal', label: 'Inline + Modal', tag: '03', desc: 'Two components, one API' },
  { href: '/demos/scroll', accent: 'scroll', label: 'Scroll negotiation', tag: '04', desc: 'Lists inside sheets, sorted' },
  { href: '/demos/position', accent: 'position', label: 'Position tracking', tag: '05', desc: 'Drive UI from sheet position' },
  { href: '/demos/programmatic', accent: 'programmatic', label: 'Programmatic detents', tag: '06', desc: 'Snap points only code can reach' },
];

export default function Launcher() {
  const router = useRouter();
  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.eyebrow}>@swmansion</Text>
          <Text style={styles.title}>
            React Native{'\n'}Bottom Sheet
          </Text>
          <Text style={styles.subtitle}>
            A native bottom sheet for React Native. Six demos, one library.
          </Text>

          <View style={styles.list}>
            {demos.map((demo) => {
              const accentPalette = screenAccents[demo.accent];
              return (
                <Pressable
                  key={demo.href}
                  onPress={() => router.push(demo.href)}
                  style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
                >
                  <View style={[styles.dot, { backgroundColor: accentPalette.main }]} />
                  <View style={styles.cardBody}>
                    <View style={styles.cardRow}>
                      <Text style={[styles.cardTag, { color: accentPalette.main }]}>
                        {demo.tag}
                      </Text>
                      <Text style={styles.cardLabel}>{demo.label}</Text>
                    </View>
                    <Text style={styles.cardDesc}>{demo.desc}</Text>
                  </View>
                  <Text style={styles.cardArrow}>→</Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  safe: { flex: 1 },
  scroll: { padding: spacing.xl, paddingTop: spacing.lg },
  eyebrow: {
    ...typography.caption,
    color: colors.text,
    opacity: 0.6,
    marginBottom: spacing.md,
  },
  title: {
    fontFamily: fonts.medium,
    fontSize: 44,
    fontWeight: '500',
    letterSpacing: -0.6,
    color: colors.text,
    lineHeight: 48,
  },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.md,
  },
  list: { marginTop: spacing.xxl, gap: spacing.sm },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderMuted,
  },
  cardPressed: { backgroundColor: colors.bgMuted, transform: [{ scale: 0.995 }] },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: spacing.md,
  },
  cardBody: { flex: 1 },
  cardRow: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.sm },
  cardTag: {
    ...typography.caption,
    width: 22,
  },
  cardLabel: { ...typography.heading, color: colors.text, fontSize: 17 },
  cardDesc: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: 2,
    fontSize: 13,
    lineHeight: 18,
  },
  cardArrow: {
    color: colors.text,
    opacity: 0.4,
    fontSize: 20,
    fontFamily: fonts.medium,
    marginLeft: spacing.md,
  },
});
