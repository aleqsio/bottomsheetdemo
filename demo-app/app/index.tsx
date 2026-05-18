import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography } from '../theme';

const demos = [
  { href: '/demos/native', label: 'Native performance', tag: '01', desc: 'Buttery drag & snap' },
  { href: '/demos/content', label: 'Content sizing', tag: '02', desc: "Detents auto-fit your content" },
  { href: '/demos/modal', label: 'Inline + Modal', tag: '03', desc: 'Two components, one API' },
  { href: '/demos/scroll', label: 'Scroll negotiation', tag: '04', desc: 'Lists inside sheets, sorted' },
  { href: '/demos/position', label: 'Position tracking', tag: '05', desc: 'Drive UI from sheet position' },
  { href: '/demos/programmatic', label: 'Programmatic detents', tag: '06', desc: 'Snap points only code can reach' },
] as const;

export default function Launcher() {
  const router = useRouter();
  return (
    <View style={styles.root}>
      <View style={styles.accent} />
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
            {demos.map((demo) => (
              <Pressable
                key={demo.href}
                onPress={() => router.push(demo.href)}
                style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
              >
                <Text style={styles.cardTag}>{demo.tag}</Text>
                <View style={styles.cardBody}>
                  <Text style={styles.cardLabel}>{demo.label}</Text>
                  <Text style={styles.cardDesc}>{demo.desc}</Text>
                </View>
                <Text style={styles.cardArrow}>→</Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  accent: {
    position: 'absolute',
    top: -160,
    right: -160,
    width: 420,
    height: 420,
    borderRadius: 210,
    backgroundColor: colors.accent,
    opacity: 0.22,
  },
  safe: { flex: 1 },
  scroll: { padding: spacing.xl, paddingTop: spacing.lg },
  eyebrow: {
    ...typography.caption,
    color: colors.accent,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 40,
    fontWeight: '800',
    letterSpacing: -1.2,
    color: colors.textInverse,
    lineHeight: 44,
  },
  subtitle: {
    ...typography.body,
    color: colors.textInverse,
    opacity: 0.6,
    marginTop: spacing.md,
    lineHeight: 22,
  },
  list: { marginTop: spacing.xxl, gap: spacing.md },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgElevated,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  cardPressed: { opacity: 0.7, transform: [{ scale: 0.99 }] },
  cardTag: {
    ...typography.caption,
    color: colors.accent,
    width: 30,
  },
  cardBody: { flex: 1, marginLeft: spacing.md },
  cardLabel: { ...typography.heading, color: colors.textInverse },
  cardDesc: {
    ...typography.body,
    color: colors.textInverse,
    opacity: 0.55,
    marginTop: 2,
    fontSize: 13,
  },
  cardArrow: {
    color: colors.textInverse,
    opacity: 0.4,
    fontSize: 20,
  },
});
