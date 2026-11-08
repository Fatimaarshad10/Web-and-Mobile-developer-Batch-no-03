import { Ionicons } from '@expo/vector-icons';
import { router, usePathname } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../lib/theme';
import { PressScale } from './ui';

const TABS = [
  { href: '/', icon: 'home', label: 'Home' },
  { href: '/help', icon: 'happy', label: 'Mental help' },
  { href: '/checkin', icon: 'book', label: 'Daily check-in' },
] as const;

// Floating pill bar shared by the Home and Mental Help screens.
export function BottomBar() {
  const path = usePathname();
  const { bottom } = useSafeAreaInsets();
  return (
    <View style={{
      position: 'absolute', left: 40, right: 40, bottom: bottom + 8, height: 64, borderRadius: 32,
      backgroundColor: C.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around',
      boxShadow: '0 8px 24px rgba(61, 44, 69, 0.12)',
    }}>
      {TABS.map(t => {
        const active = path === t.href;
        return (
          <PressScale
            key={t.href}
            accessibilityLabel={t.label}
            accessibilityState={{ selected: active }}
            onPress={() => (t.href === '/checkin' ? router.push(t.href) : router.navigate(t.href))}
            style={{
              width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center',
              backgroundColor: active ? '#FDE6D4' : 'transparent',
            }}>
            <Ionicons name={active ? t.icon : `${t.icon}-outline`} size={24} color={active ? C.orange : C.muted} />
          </PressScale>
        );
      })}
    </View>
  );
}
