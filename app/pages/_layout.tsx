// import { Stack } from 'expo-router';
// import { StatusBar } from 'expo-status-bar';
// import React from 'react';
// import { GestureHandlerRootView } from 'react-native-gesture-handler';
// import { SafeAreaProvider } from 'react-native-safe-area-context';

// export default function AuthLayout() {
//   return (
//     <SafeAreaProvider>
//       <GestureHandlerRootView style={{ flex: 1 }}>
//         <StatusBar style="dark" />
//         <Stack screenOptions={{ headerShown: false }}>
//           {/* <Stack.Screen name="onboarding" /> */}
//           <Stack.Screen name="accountDetails" />
//           <Stack.Screen name="help&Support" />
//           <Stack.Screen name="paymentMethods" />
//           <Stack.Screen name="savedAddresses" />
//           <Stack.Screen name="terms&Policies" />
//         </Stack>
//       </GestureHandlerRootView>
//     </SafeAreaProvider>
//   );
// }


import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from '../../context/ThemeContext';

function AuthLayoutContent() {
  const { theme } = useTheme();
  const { dark: isDark } = theme;

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <StatusBar style={isDark ? "light" : "dark"} />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="accountDetails" />
          <Stack.Screen name="help&Support" />
          <Stack.Screen name="paymentMethods" />
          <Stack.Screen name="savedAddresses" />
          <Stack.Screen name="terms&Policies" />
        </Stack>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

export default function AuthLayout() {
  return (
    <ThemeProvider>
      <AuthLayoutContent />
    </ThemeProvider>
  );
}