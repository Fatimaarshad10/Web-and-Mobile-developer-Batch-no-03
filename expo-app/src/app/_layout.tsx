import {
  Quicksand_400Regular, Quicksand_500Medium, Quicksand_600SemiBold, Quicksand_700Bold, useFonts,
} from '@expo-google-fonts/quicksand';
import { Stack } from 'expo-router';

export default function RootLayout() {
  const [loaded] = useFonts({ Quicksand_400Regular, Quicksand_500Medium, Quicksand_600SemiBold, Quicksand_700Bold });
  if (!loaded) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ animation: 'fade' }} />
      <Stack.Screen name="help" options={{ animation: 'fade' }} />
      <Stack.Screen name="sessions" />
      <Stack.Screen name="checkin" options={{ headerShown: true, title: 'Daily check-in', presentation: 'modal' }} />
      <Stack.Screen name="date" options={{ headerShown: true, title: 'Date picker' }} />
    </Stack>
  );
}
