import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function AuthLayout() {
  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }}>
          {/* <Stack.Screen name="onboarding" /> */}
          <Stack.Screen name="signIn" />
          <Stack.Screen name="signUp" />
        </Stack>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}