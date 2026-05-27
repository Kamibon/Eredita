import { Stack } from "expo-router";
import ContextProvider from "./ContextProvider";

export default function RootLayout() {
  return (
    <ContextProvider>
      <Stack>
        <Stack.Screen name="startScreen" options={{ headerShown: false }} />
        <Stack.Screen name="(game)" options={{ headerShown: false }} />
      </Stack>
    </ContextProvider>
  );
}
