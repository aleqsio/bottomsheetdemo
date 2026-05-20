import { View, StyleSheet, ViewProps } from 'react-native';
import { colors, palette, radius, shadows } from '../theme';

type Props = ViewProps & {
  /** Accent color for the drag handle. Falls back to a neutral grey. */
  handleColor?: string;
};

export function SheetSurface({ children, style, handleColor, ...rest }: Props) {
  return (
    <View style={[styles.surface, style]} {...rest}>
      <View
        style={[
          styles.handle,
          { backgroundColor: handleColor ?? palette.primaryBlue20 },
        ]}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  surface: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingTop: 10,
    paddingHorizontal: 20,
    paddingBottom: 28,
    ...shadows.sheet,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    borderRadius: 3,
    marginBottom: 14,
  },
});
