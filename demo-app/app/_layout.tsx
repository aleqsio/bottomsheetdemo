import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BottomSheetProvider } from '@swmansion/react-native-bottom-sheet';
import { colors } from '../theme';
import { useAeonikFonts } from '../theme/useAeonikFonts';

export default function RootLayout() {
  // Loads Aeonik weights if the .otf files are dropped into assets/fonts/.
  // Without the files, the hook is a no-op and we fall back to the system font.
  useAeonikFonts();

  return (
    <SafeAreaProvider>
      <BottomSheetProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.bg },
            animation: 'fade',
          }}
        />
      </BottomSheetProvider>
    </SafeAreaProvider>
  );
}
