import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router/react-navigation";
import "@/global.css";
import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import { useFonts } from 'expo-font';
import { Slot, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SessionProvider } from '@/lib/session/Provider';
import { ReactQueryProvider } from '@/lib/react-query';
import { AppUpdateModal } from '@/components/AppUpdateModal';
import Entypo from '@expo/vector-icons/Entypo';
import * as Font from 'expo-font';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        await Font.loadAsync(Entypo.font);
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  const onLayoutRootView = useCallback(() => {
    if (appIsReady) {
      // This tells the splash screen to hide immediately! If we call this after
      // `setAppIsReady`, then we may see a blank screen while the app is
      // loading its initial state and rendering its first pixels. So instead,
      // we hide the splash screen once we know the root view has already
      // performed layout.
      SplashScreen.hide();
    }
  }, [appIsReady]);

  if (!appIsReady) {
    return null;
  }

  return (
    <ReactQueryProvider>
      <GluestackUIProvider mode="light">
        <SafeAreaProvider onLayout={onLayoutRootView}>
          <ThemeProvider value={DefaultTheme}>
            <SessionProvider>
              <Slot />
              <AppUpdateModal />
            </SessionProvider>
            <StatusBar style="auto" />
          </ThemeProvider>
        </SafeAreaProvider>
      </GluestackUIProvider>
    </ReactQueryProvider>
  );
}
