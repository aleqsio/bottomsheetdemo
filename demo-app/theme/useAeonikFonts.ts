import { useFonts } from 'expo-font';

/**
 * Loads Aeonik fonts at runtime *if* the .otf files are present in
 * `assets/fonts/`. Update this map when the licensed files are added —
 * a `require()` is the only way Metro picks up a font file.
 *
 * To activate, drop the files into `assets/fonts/` and uncomment the
 * matching lines below.
 */
export function useAeonikFonts() {
  useFonts({
    // 'Aeonik-Regular': require('../assets/fonts/Aeonik-Regular.otf'),
    // 'Aeonik-Medium': require('../assets/fonts/Aeonik-Medium.otf'),
    // 'Aeonik-Bold': require('../assets/fonts/Aeonik-Bold.otf'),
  });
}
