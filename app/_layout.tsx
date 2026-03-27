import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import * as SystemUI from 'expo-system-ui';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const MY_COLOR = '#1c1f26';  

export default function RootLayout() {
  // Set the system background color once
  SystemUI.setBackgroundColorAsync(MY_COLOR);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: MY_COLOR },  
        }}
      />
    </SafeAreaProvider>
  );
}