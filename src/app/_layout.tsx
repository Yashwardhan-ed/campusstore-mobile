import { Stack } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: '#143e33' }, headerTintColor: '#fffdf5' }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false, statusBarStyle: 'dark' }} />
      <Stack.Screen name="category/[id]" options={{ title: 'Category', statusBarStyle: 'light', headerBackTitle: 'Back' }} />
    </Stack>
  );
}
