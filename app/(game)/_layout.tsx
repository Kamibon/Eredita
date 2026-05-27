import { Stack } from "expo-router";
import React from "react";

const GameLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="questions" options={{ headerShown: false }} />
      <Stack.Screen name="trueOrFalse" options={{ headerShown: false }} />
      <Stack.Screen name="insertPlayers" options={{ headerShown: false }} />
    </Stack>
  );
};

export default GameLayout;
