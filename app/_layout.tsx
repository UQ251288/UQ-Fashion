import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="screens/onboarding" />
        <Stack.Screen name="screens/auth" />
        <Stack.Screen name="screens/detail" />
        <Stack.Screen name="screens/checkout-address" />
        <Stack.Screen name="screens/checkout-payment" />
        <Stack.Screen name="screens/checkout-success" />
        <Stack.Screen name="screens/orders" />
        <Stack.Screen name="screens/tracking" />
        <Stack.Screen name="screens/wishlist" />
        <Stack.Screen name="screens/vouchers" />
        <Stack.Screen name="screens/search" />
        <Stack.Screen name="screens/support" />
        <Stack.Screen name="screens/settings" />
        <Stack.Screen name="screens/reviews" />
        <Stack.Screen name="screens/category-men" />
        <Stack.Screen name="screens/category-women" />
        <Stack.Screen name="screens/category-kids" />
        <Stack.Screen name="screens/stores" />
        <Stack.Screen name="screens/brand" />
        <Stack.Screen name="screens/size-guide" />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
