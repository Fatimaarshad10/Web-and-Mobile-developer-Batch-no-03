import { useEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Alert, Animated, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Blob } from '../components/Blob';
import { FadeIn, PressScale, Txt } from '../components/ui';
import { C } from '../lib/theme';

const DAYS = [3, 4, 5, 6, 7, 8, 9];
const PRICE_PER_DAY = 15;
const DISCOUNT = 1;
const SIDE = 22;
const THUMB = 18;

export default function Sessions() {
  const { top, bottom } = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [days, setDays] = useState(4);
  const thumbX = useState(() => new Animated.Value(0))[0];
  const track = width - SIDE * 2;
  const step = track / DAYS.length;

  // Slide the marker on the gradient bar to the chosen day.
  useEffect(() => {
    const x = step * DAYS.indexOf(days) + step / 2 - THUMB / 2;
    Animated.spring(thumbX, { toValue: x, useNativeDriver: true, bounciness: 10 }).start();
  }, [days, step, thumbX]);

  const total = days * PRICE_PER_DAY - DISCOUNT;

  return (
    <View style={{ flex: 1, backgroundColor: C.lilac }}>
      {/* top: character */}
      <View style={{ height: '52%', paddingTop: top + 8 }}>
        <FadeIn style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SIDE, zIndex: 1 }}>
          <PressScale
            accessibilityLabel="Back"
            onPress={() => router.back()}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: C.white, borderRadius: 24, paddingHorizontal: 18, height: 44 }}>
            <Ionicons name="arrow-back" size={18} color={C.ink} />
            <Txt w={700} style={{ fontSize: 12, letterSpacing: 1 }}>BACK</Txt>
          </PressScale>
          <Txt w={700} style={{ fontSize: 18 }}>Buy Sessions</Txt>
        </FadeIn>

        <Blob size={250} color="purple" style={{ position: 'absolute', right: -30, bottom: -40 }} />

        {/* scalloped badge */}
        <FadeIn delay={250} style={{ position: 'absolute', left: SIDE, top: top + 120, width: 140, height: 140, alignItems: 'center', justifyContent: 'center' }}>
          {[0, 30, 60].map(deg => (
            <View key={deg} style={{
              position: 'absolute', width: 118, height: 118, borderRadius: 34,
              backgroundImage: 'linear-gradient(135deg, #FFC56B, #F59A3E)', transform: [{ rotate: `${deg}deg` }],
            }} />
          ))}
          <View style={{ position: 'absolute', top: -12, width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFE2B0', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.12)' }}>
            <Ionicons name="happy-outline" size={20} color={C.orange} />
          </View>
          <Txt w={700} style={{ color: C.white, fontSize: 13, textAlign: 'center', width: 100 }}>Get your mental health in order.</Txt>
        </FadeIn>
      </View>

      {/* bottom sheet: pick days and pay */}
      <FadeIn delay={150} style={{ flex: 1, backgroundColor: C.white, borderTopLeftRadius: 40, borderTopRightRadius: 40, paddingTop: 26, paddingBottom: bottom + 16 }}>
        <View style={{ marginHorizontal: SIDE, height: 30, borderRadius: 15, justifyContent: 'center', backgroundImage: 'linear-gradient(90deg, #B49CE8, #E9A6C4, #F7A24D, #F9C74F)' }}>
          <Animated.View style={{
            position: 'absolute', width: THUMB, height: 22, borderRadius: 6, borderWidth: 2, borderColor: 'rgba(255,255,255,0.9)',
            transform: [{ translateX: thumbX }],
          }} />
        </View>

        <View style={{ flexDirection: 'row', marginHorizontal: SIDE, marginTop: 12 }}>
          {DAYS.map(d => {
            const active = d === days;
            return (
              <PressScale
                key={d}
                accessibilityLabel={`${d} days`}
                accessibilityState={{ selected: active }}
                onPress={() => setDays(d)}
                outerStyle={{ flex: 1 }}
                style={{ alignItems: 'center', height: 90 }}>
                <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: active ? C.orange : '#3D2C4540', marginBottom: 6 }} />
                <Txt w={active ? 700 : 500} style={{ fontSize: active ? 40 : 24, color: active ? C.orange : '#CFC8D3' }}>{d}</Txt>
                {active ? <Txt w={600} style={{ fontSize: 12, color: C.orange }}>Days</Txt> : null}
              </PressScale>
            );
          })}
        </View>

        <View style={{ flex: 1, flexDirection: 'row', alignItems: 'flex-end', marginHorizontal: SIDE }}>
          <View style={{ flex: 1 }}>
            <Txt style={{ fontSize: 14, color: C.muted }}>Total</Txt>
            <Txt w={700} style={{ fontSize: 52, lineHeight: 58 }}>
              {total}<Txt w={700} style={{ fontSize: 18 }}>$</Txt>
            </Txt>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginRight: 16, marginBottom: 14 }}>
            <Ionicons name="pricetag-outline" size={14} color={C.muted} />
            <Txt style={{ fontSize: 12, color: C.muted }}>Discount{'\n'}applied</Txt>
          </View>
          <PressScale
            accessibilityLabel={`Buy ${days} days for ${total} dollars`}
            // shortcut: demo only, no real payment; needs a payment provider before this goes live.
            onPress={() => Alert.alert('Demo only', `This would buy ${days} days for $${total}. No payment is taken.`)}
            style={{ width: 84, height: 100, borderRadius: 32, backgroundImage: 'linear-gradient(160deg, #FFA45C, #F2783A)', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 24px rgba(242, 120, 58, 0.35)' }}>
            <Ionicons name="cart-outline" size={30} color={C.white} />
          </PressScale>
        </View>
      </FadeIn>
    </View>
  );
}
