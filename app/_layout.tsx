import {
  Kanit_400Regular,
  Kanit_700Bold,
  useFonts,
} from "@expo-google-fonts/kanit";
import { Stack } from "expo-router";
// import * as SplashScreen form "expo-splash-screen";

export default function RootLayout() {
  const [fontLoaded] = useFonts({
    Kanit_400Regular,
    Kanit_700Bold,
  });

  if (!fontLoaded) {
    return null;
  }
  //----------------------------------------
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="bmr" />
    </Stack>
  );
}
