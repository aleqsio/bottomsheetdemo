import { View, StyleSheet, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import {
  ScreenAccent,
  colors,
  fonts,
  screenAccents,
  spacing,
  typography,
} from '../theme';

type Props = {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  hint?: string;
  showBack?: boolean;
  /** Which brand accent identifies this screen. */
  accent?: ScreenAccent;
};

export function ScreenBackground({
  children,
  title,
  subtitle,
  hint,
  showBack = true,
  accent,
}: Props) {
  const router = useRouter();
  const accentPalette = accent ? screenAccents[accent] : null;

  return (
    <View style={styles.root}>
      {accentPalette && (
        <View
          style={[styles.accent, { backgroundColor: accentPalette.main, opacity: 0.18 }]}
        />
      )}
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
  accent: {
    position: 'absolute',
    top: -140,
    right: -140,
    width: 360,
    height: 360,
    borderRadius: 180,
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
    color: colors.text,
    fontSize: 14,
    fontWeight: '500',
    fontFamily: fonts.medium,
    opacity: 0.7,
  },
  header: {
    paddingTop: 110,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
  },
  title: { ...typography.display, color: colors.text },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.sm,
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
    color: colors.textMuted,
  },
});
