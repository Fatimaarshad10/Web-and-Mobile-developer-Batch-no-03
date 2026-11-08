import { ReactNode, useEffect, useState } from 'react';
import { Animated, Pressable, PressableProps, StyleProp, Text, TextProps, ViewStyle } from 'react-native';
import { C, FONT } from '../lib/theme';

// Text in the app's rounded font. `w` picks the weight.
export function Txt({ w = 500, style, ...props }: TextProps & { w?: keyof typeof FONT }) {
  return <Text {...props} style={[{ fontFamily: FONT[w], color: C.ink }, style]} />;
}

// A button that squishes slightly when pressed.
export function PressScale({ style, outerStyle, children, ...props }: Omit<PressableProps, 'style' | 'children'> & {
  style?: StyleProp<ViewStyle>;
  outerStyle?: StyleProp<ViewStyle>; // layout of the touch area itself, e.g. flex: 1 in a row
  children?: ReactNode;
}) {
  const scale = useState(() => new Animated.Value(1))[0];
  const to = (v: number) => Animated.spring(scale, { toValue: v, useNativeDriver: true, speed: 40, bounciness: 8 }).start();
  return (
    <Pressable accessibilityRole="button" {...props} style={outerStyle} onPressIn={() => to(0.94)} onPressOut={() => to(1)}>
      <Animated.View style={[style, { transform: [{ scale }] }]}>{children}</Animated.View>
    </Pressable>
  );
}

// Fades and slides its children up when the screen opens.
export function FadeIn({ delay = 0, style, children }: { delay?: number; style?: StyleProp<ViewStyle>; children: ReactNode }) {
  const v = useState(() => new Animated.Value(0))[0];
  useEffect(() => {
    Animated.timing(v, { toValue: 1, duration: 450, delay, useNativeDriver: true }).start();
  }, [v, delay]);
  const translateY = v.interpolate({ inputRange: [0, 1], outputRange: [18, 0] });
  return <Animated.View style={[style, { opacity: v, transform: [{ translateY }] }]}>{children}</Animated.View>;
}
