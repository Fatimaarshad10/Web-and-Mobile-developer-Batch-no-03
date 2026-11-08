import { useEffect, useState } from 'react';
import { Animated, Easing, StyleProp, View, ViewStyle } from 'react-native';

const PALETTES = {
  purple: { light: '#E2D8FF', base: '#A08BE6', dark: '#7C66CC' },
  yellow: { light: '#FFF3B8', base: '#FFD25E', dark: '#F5A93A' },
  peach: { light: '#FFE1CF', base: '#FFB38A', dark: '#F28A5A' },
};

// A soft, floating, blinking character drawn with plain views.
export function Blob({ size = 160, color = 'purple', style }: {
  size?: number;
  color?: keyof typeof PALETTES;
  style?: StyleProp<ViewStyle>;
}) {
  const p = PALETTES[color];
  const float = useState(() => new Animated.Value(0))[0];
  const blink = useState(() => new Animated.Value(1))[0];

  useEffect(() => {
    const ease = Easing.inOut(Easing.sin);
    const floatLoop = Animated.loop(Animated.sequence([
      Animated.timing(float, { toValue: 1, duration: 1800, easing: ease, useNativeDriver: true }),
      Animated.timing(float, { toValue: 0, duration: 1800, easing: ease, useNativeDriver: true }),
    ]));
    const blinkLoop = Animated.loop(Animated.sequence([
      Animated.delay(2600),
      Animated.timing(blink, { toValue: 0.1, duration: 90, useNativeDriver: true }),
      Animated.timing(blink, { toValue: 1, duration: 120, useNativeDriver: true }),
    ]));
    floatLoop.start();
    blinkLoop.start();
    return () => { floatLoop.stop(); blinkLoop.stop(); };
  }, [float, blink]);

  const translateY = float.interpolate({ inputRange: [0, 1], outputRange: [0, -size * 0.06] });
  const rotate = float.interpolate({ inputRange: [0, 1], outputRange: ['-2deg', '2deg'] });
  const eye = size * 0.07;

  return (
    <Animated.View style={[{ width: size, height: size * 1.1, transform: [{ translateY }, { rotate }] }, style]}>
      {/* ears */}
      {[0.22, 0.58].map(left => (
        <View key={left} style={{
          position: 'absolute', top: 0, left: size * left, width: size * 0.2, height: size * 0.34,
          borderRadius: size * 0.1, backgroundImage: `linear-gradient(180deg, ${p.light}, ${p.base})`,
        }} />
      ))}
      {/* body */}
      <View style={{
        position: 'absolute', top: size * 0.16, width: size, height: size * 0.94,
        borderTopLeftRadius: size * 0.5, borderTopRightRadius: size * 0.5,
        borderBottomLeftRadius: size * 0.42, borderBottomRightRadius: size * 0.42,
        backgroundImage: `radial-gradient(circle at 35% 30%, ${p.light} 0%, ${p.base} 55%, ${p.dark} 100%)`,
      }}>
        {/* blush */}
        {[0.16, 0.66].map(left => (
          <View key={left} style={{
            position: 'absolute', top: size * 0.47, left: size * left, width: size * 0.18, height: size * 0.1,
            borderRadius: size * 0.05, backgroundColor: '#FF9DB3', opacity: 0.45,
          }} />
        ))}
        {/* eyes */}
        {[0.3, 0.63].map(left => (
          <Animated.View key={left} style={{
            position: 'absolute', top: size * 0.36, left: size * left, width: eye, height: eye * 1.25,
            borderRadius: eye, backgroundColor: '#3D2C45', transform: [{ scaleY: blink }],
          }} />
        ))}
        {/* smile */}
        <View style={{
          position: 'absolute', top: size * 0.45, left: size * 0.42, width: size * 0.16, height: size * 0.07,
          borderBottomWidth: 3, borderColor: '#3D2C45', borderBottomLeftRadius: size * 0.1, borderBottomRightRadius: size * 0.1,
        }} />
      </View>
    </Animated.View>
  );
}
