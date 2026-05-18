import { View, StyleSheet, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, typography } from '../theme';

type Props = {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  hint?: string;
  showBack?: boolean;
};

export function ScreenBackground({ children, title, subtitle, hint, showBack = true }: Props) {
  const router = useRouter();

  return (
    <View style={styles.root}>
      <View style={styles.gradient} />
      <View style={styles.gradientAccent} />
      {showBack && (
        <Pressable onPress={() => router.back()} style={styles.back} hitSlop={16}>
          <Text style={styles.backText}>←  back</Text>
        </Pressable>
      )}
      {(title || subtitle) && (
        <View style={styles.header}>
          {title && <Text style={styles.title}>{title}</Text>}
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
      )}
      <View style={styles.body}>{children}</View>
      {hint && (
        <View style={styles.hintWrap} pointerEvents="none">
          <Text style={styles.hint}>{hint}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  gradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.bg,
  },
  gradientAccent: {
    position: 'absolute',
    top: -120,
    right: -120,
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: colors.accent,
    opacity: 0.18,
  },
  back: {
    position: 'absolute',
    top: 60,
    left: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    zIndex: 10,
  },
  backText: {
    color: colors.textInverse,
    fontSize: 14,
    fontWeight: '500',
    opacity: 0.7,
  },
  header: {
    paddingTop: 110,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
  },
  title: { ...typography.display, color: colors.textInverse },
  subtitle: {
    ...typography.body,
    color: colors.textInverse,
    opacity: 0.65,
    marginTop: spacing.sm,
    lineHeight: 22,
  },
  body: { flex: 1 },
  hintWrap: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  hint: {
    ...typography.caption,
    color: colors.textInverse,
    opacity: 0.5,
  },
});
