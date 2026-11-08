import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Animated, PanResponder, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomBar } from '../components/BottomBar';
import { FadeIn, PressScale, Txt } from '../components/ui';
import { C } from '../lib/theme';

// shortcut: questions are hard-coded; move them to a Supabase table when real content exists.
const QUESTIONS = [
  { author: 'Dr. Amna Khan', avatar: '👩🏽‍⚕️', q: 'How do I stop overthinking at night?', minutes: 23, users: '1.2K' },
  { author: 'Dr. Sara Malik', avatar: '🧑🏻‍⚕️', q: 'Why do I feel tired even after sleeping?', minutes: 15, users: '980' },
  { author: 'Dr. Omar Raza', avatar: '👨🏾‍⚕️', q: 'How can I calm down before an exam?', minutes: 18, users: '2.4K' },
  { author: 'Dr. Hina Shah', avatar: '👩🏻‍⚕️', q: 'What helps when I feel lonely?', minutes: 20, users: '1.7K' },
];

const SWIPE_OUT = 120;

export default function Help() {
  const { top } = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const [saved, setSaved] = useState<Set<number>>(new Set());
  const drag = useState(() => new Animated.ValueXY())[0];
  const star = useState(() => new Animated.Value(1))[0];

  // Drag the top card; past SWIPE_OUT it flies off and the next card comes forward.
  const [pan] = useState(() => PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 8,
    onPanResponderMove: Animated.event([null, { dx: drag.x, dy: drag.y }], { useNativeDriver: false }),
    onPanResponderRelease: (_, g) => {
      if (Math.abs(g.dx) > SWIPE_OUT) {
        Animated.timing(drag, { toValue: { x: Math.sign(g.dx) * width * 1.4, y: g.dy }, duration: 220, useNativeDriver: false })
          .start(() => {
            drag.setValue({ x: 0, y: 0 });
            setIndex(i => (i + 1) % QUESTIONS.length);
          });
      } else {
        Animated.spring(drag, { toValue: { x: 0, y: 0 }, useNativeDriver: false, bounciness: 10 }).start();
      }
    },
  }));

  function toggleSave() {
    setSaved(s => {
      const next = new Set(s);
      if (next.has(index)) next.delete(index); else next.add(index);
      return next;
    });
    star.setValue(0.6);
    Animated.spring(star, { toValue: 1, useNativeDriver: true, bounciness: 18 }).start();
  }

  const rotate = drag.x.interpolate({ inputRange: [-200, 0, 200], outputRange: ['-18deg', '-4deg', '10deg'] });
  const q = QUESTIONS[index];
  const isSaved = saved.has(index);

  return (
    <View style={{
      flex: 1, paddingTop: top + 8,
      backgroundImage: 'linear-gradient(180deg, #F59A55 0%, #F8B98A 38%, #FCE3D2 62%, #FFF8F4 85%)',
    }}>
      <FadeIn style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 22 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: C.white, borderRadius: 24, paddingHorizontal: 16, height: 44 }}>
          <Ionicons name="search" size={18} color={C.ink} />
          <Txt w={700} style={{ fontSize: 12, letterSpacing: 1 }}>SEARCH</Txt>
        </View>
        <PressScale accessibilityLabel="Settings" style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="settings-outline" size={20} color={C.ink} />
        </PressScale>
      </FadeIn>

      <FadeIn delay={100} style={{ alignItems: 'center', marginTop: 34, gap: 6 }}>
        <Txt w={700} style={{ fontSize: 32, color: C.white }}>Mental Help</Txt>
        <Txt style={{ fontSize: 14, color: C.white, opacity: 0.9 }}>Improve your mental health.</Txt>
      </FadeIn>

      <FadeIn delay={200} style={{ alignItems: 'center', marginTop: 36, height: 300 }}>
        {/* the cards waiting underneath */}
        {[2, 1].map(depth => (
          <View key={depth} style={[cardShape, {
            position: 'absolute', opacity: 0.55, top: depth * -10,
            transform: [{ rotate: `${depth * 3 - 6}deg` }, { scale: 1 - depth * 0.04 }],
          }]} />
        ))}

        <Animated.View
          {...pan.panHandlers}
          style={[cardShape, { padding: 22, transform: [{ translateX: drag.x }, { translateY: drag.y }, { rotate }] }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Txt style={{ fontSize: 24 }}>{q.avatar}</Txt>
            <View style={{ flex: 1 }}>
              <Txt w={700} style={{ fontSize: 13 }}>{q.author}</Txt>
              <Txt style={{ fontSize: 11, color: C.muted }}>Therapist</Txt>
            </View>
            <Ionicons name="ellipsis-vertical" size={16} color={C.ink} />
          </View>

          <Txt w={700} style={{ fontSize: 24, textAlign: 'center', marginTop: 26, lineHeight: 32 }}>{q.q}</Txt>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 22 }}>
            <Txt style={{ fontSize: 11, color: C.muted }}>⏱ {q.minutes} Minutes</Txt>
            <View style={{ flex: 1, height: 1, backgroundColor: '#EADFD8', marginHorizontal: 10 }} />
            <Txt style={{ fontSize: 11, color: C.muted }}>👥 {q.users} Users</Txt>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 16, marginTop: 22 }}>
            <PressScale
              accessibilityLabel={isSaved ? 'Remove from saved' : 'Save question'}
              onPress={toggleSave}
              style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: '#EFE9F7', alignItems: 'center', justifyContent: 'center' }}>
              <Animated.View style={{ transform: [{ scale: star }] }}>
                <Ionicons name={isSaved ? 'star' : 'star-outline'} size={20} color={isSaved ? '#F5A93A' : C.purple} />
              </Animated.View>
            </PressScale>
            <PressScale
              accessibilityLabel="Book a session"
              onPress={() => router.push('/sessions')}
              style={{ width: 50, height: 50, borderRadius: 25, borderWidth: 1.5, borderColor: C.orange, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="chatbubble-ellipses-outline" size={20} color={C.orange} />
            </PressScale>
          </View>
        </Animated.View>
      </FadeIn>

      <Txt style={{ textAlign: 'center', color: C.muted, fontSize: 12, marginTop: 8 }}>Swipe the card for the next question</Txt>
      <BottomBar />
    </View>
  );
}

const cardShape = {
  width: 300, height: 290, borderRadius: 36, backgroundColor: C.white,
  boxShadow: '0 16px 40px rgba(242, 120, 58, 0.18)',
} as const;
