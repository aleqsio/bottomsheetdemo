import { View, StyleSheet, ViewProps } from 'react-native';
import { colors, radius } from '../theme';

export function SheetSurface({ children, style, ...rest }: ViewProps) {
  return (
    <View style={[styles.surface, style]} {...rest}>
      <View style={styles.handle} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  surface: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingTop: 10,
    paddingHorizontal: 20,
    paddingBottom: 28,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: -6 },
    shadowRadius: 24,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#D6D6DE',
    marginBottom: 14,
  },
});
