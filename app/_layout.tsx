import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import "@/global.css";
import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import { useFonts } from 'expo-font';
import { Slot, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SessionProvider } from '@/lib/session/Provider';

SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  initialRouteName: "/home",
};

export default function RootLayout() {
    const [loaded] = useFonts({
      SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    });
  
    useEffect(() => {
      if (loaded) {
        SplashScreen.hideAsync();
      }
    }, [loaded]);
  
    if (!loaded) {
      return null;
    }
  return <GluestackUIProvider mode="light">
  <SafeAreaProvider>
    <ThemeProvider
      value={DefaultTheme}
    >
      <SessionProvider>
        <Slot />
      </SessionProvider>
      <StatusBar style="auto" />
    </ThemeProvider>
  </SafeAreaProvider>
</GluestackUIProvider>;
}
