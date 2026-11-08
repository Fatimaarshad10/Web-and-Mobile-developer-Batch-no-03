import { useCallback, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Blob } from '../components/Blob';
import { BottomBar } from '../components/BottomBar';
import { FadeIn, PressScale, Txt } from '../components/ui';
import { supabase } from '../lib/supabase';
import { Checkin, MOODS, dayKey } from '../lib/moods';
import { C } from '../lib/theme';

// The last 7 calendar days, oldest first.
function lastWeek() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d;
  });
}

const CARDS = [
  { tag: 'Self Care', title: 'Keep your\nhead up.', bg: 'linear-gradient(140deg, #FFB45E, #F2783A)', blob: 'yellow', href: '/checkin' },
  { tag: 'Calm', title: 'Breathe in,\nslow down.', bg: 'linear-gradient(140deg, #D7C9F7, #9C86DE)', blob: 'purple', href: '/help' },
] as const;

export default function Home() {
  const [checkins, setCheckins] = useState<Checkin[]>([]);
  const [error, setError] = useState('');
  const { top } = useSafeAreaInsets();
  const week = lastWeek();

  // Refetch every time Home comes back into view (e.g. after saving a check-in).
  useFocusEffect(
    useCallback(() => {
      supabase
        .from('checkins')
        .select('day, mood, energy, stress')
        .gte('day', dayKey(lastWeek()[0]))
        .then(({ data, error }) => {
          if (error) setError(error.message);
          else { setError(''); setCheckins(data); }
        });
    }, []),
  );

  const byDay = new Map(checkins.map(c => [c.day, c]));
  const today = byDay.get(dayKey(new Date()));

  // Most frequent mood this week.
  const counts = new Map<string, number>();
  checkins.forEach(c => counts.set(c.mood, (counts.get(c.mood) ?? 0) + 1));
  const topKey = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
  const topMood = MOODS.find(m => m.key === topKey);

  return (
    <View style={{ flex: 1, backgroundColor: C.white }}>
      <ScrollView contentContainerStyle={{ paddingTop: top + 12, paddingBottom: 120, gap: 22 }}>
        {/* header */}
        <FadeIn style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 22 }}>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: '#FDE6D4', alignItems: 'center', justifyContent: 'center' }}>
                <Txt style={{ fontSize: 12 }}>🌸</Txt>
              </View>
              <Txt style={{ fontSize: 15, color: C.muted }}>Hello,</Txt>
            </View>
            <Txt w={700} style={{ fontSize: 28 }}>Fatima</Txt>
          </View>
          <PressScale accessibilityLabel="Notifications" style={iconButton}>
            <Ionicons name="notifications-outline" size={20} color={C.orange} />
            <View style={{ position: 'absolute', top: 12, right: 13, width: 8, height: 8, borderRadius: 4, backgroundColor: '#E5533D' }} />
          </PressScale>
          <PressScale accessibilityLabel="Daily check-in" onPress={() => router.push('/checkin')} style={[iconButton, { marginLeft: 10 }]}>
            <Ionicons name="calendar-outline" size={20} color={C.orange} />
          </PressScale>
        </FadeIn>

        {/* swipeable cards */}
        <FadeIn delay={100}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} snapToInterval={262} decelerationRate="fast" contentContainerStyle={{ paddingHorizontal: 22, gap: 12 }}>
            {CARDS.map(card => (
              <PressScale
                key={card.tag}
                accessibilityLabel={card.title.replace('\n', ' ')}
                onPress={() => router.push(card.href)}
                style={{ width: 250, height: 180, borderRadius: 32, overflow: 'hidden', backgroundImage: card.bg }}>
                <Blob size={110} color={card.blob} style={{ position: 'absolute', left: -6, bottom: -26 }} />
                <View style={{ position: 'absolute', top: 16, right: 16, backgroundColor: C.white, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 3 }}>
                  <Txt w={700} style={{ fontSize: 11 }}>{card.tag}</Txt>
                </View>
                <Txt w={700} style={{ position: 'absolute', top: 54, right: 18, fontSize: 20, color: C.white, textAlign: 'right' }}>
                  {card === CARDS[0] && today ? 'Nice, you\nchecked in.' : card.title}
                </Txt>
                <View style={{ position: 'absolute', right: 16, bottom: 16, width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.3)', alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="arrow-forward" size={18} color={C.white} />
                </View>
              </PressScale>
            ))}
          </ScrollView>
        </FadeIn>

        <FadeIn delay={200} style={{ paddingHorizontal: 22, gap: 12 }}>
          <Txt w={600} style={{ fontSize: 16, color: C.muted }}>Your week at a glance</Txt>
          {error ? <Txt style={{ color: '#C0392B' }}>{error}</Txt> : null}

          {/* weekly mood */}
          <View style={{ backgroundColor: C.cream, borderRadius: 28, padding: 18, gap: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {/* soft "painted" mood chart */}
              <View style={{
                width: 120, height: 84, borderTopLeftRadius: 60, borderTopRightRadius: 60, overflow: 'hidden',
                backgroundImage: 'radial-gradient(circle at 25% 40%, #C9B8F2 0%, transparent 45%), radial-gradient(circle at 55% 30%, #FFD86B 0%, transparent 45%), radial-gradient(circle at 85% 70%, #F7A06A 0%, transparent 50%), linear-gradient(90deg, #E9DEFB, #FFE7C8)',
              }}>
                <View style={{ position: 'absolute', bottom: -30, left: 30, width: 60, height: 60, borderRadius: 30, backgroundColor: C.cream }} />
              </View>
              <View style={{ flex: 1, alignItems: 'flex-end', gap: 4 }}>
                <Txt w={600} style={{ fontSize: 14 }}>Weekly Mood</Txt>
                <Txt w={400} style={{ fontSize: 28 }}>{topMood ? topMood.label : 'No data'}</Txt>
                <View style={{ backgroundColor: '#FDE6D4', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 3 }}>
                  <Txt w={700} style={{ fontSize: 10, color: C.orange }}>TOP MOOD</Txt>
                </View>
              </View>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              {week.map(d => {
                const mood = MOODS.find(m => m.key === byDay.get(dayKey(d))?.mood);
                return (
                  <View key={dayKey(d)} style={{ alignItems: 'center', gap: 4 }}>
                    <Txt style={{ fontSize: 20, lineHeight: 26, opacity: mood ? 1 : 0.25 }}>{mood ? mood.emoji : '○'}</Txt>
                    <Txt style={{ fontSize: 11, color: C.muted }}>{d.toLocaleDateString('en', { weekday: 'narrow' })}</Txt>
                  </View>
                );
              })}
            </View>
          </View>

          {/* energy + stress */}
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {[
              { title: 'Energy', value: today?.energy, dot: '#3FB27F' },
              { title: 'Stress', value: today?.stress, dot: '#E5533D' },
            ].map(card => (
              <PressScale
                key={card.title}
                accessibilityLabel={`${card.title}, update in daily check-in`}
                onPress={() => router.push('/checkin')}
                outerStyle={{ flex: 1 }}
                style={{ backgroundColor: C.cream, borderRadius: 28, padding: 18, height: 150 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                  <Txt w={600} style={{ fontSize: 14 }}>{card.title}</Txt>
                  <View style={{ backgroundColor: '#F1E4DD', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 }}>
                    <Ionicons name="arrow-forward" size={12} color={C.ink} />
                  </View>
                </View>
                <Txt w={400} style={{ fontSize: 44, textAlign: 'center', marginTop: 14 }}>{card.value ?? '–'}</Txt>
                <View style={{ position: 'absolute', left: 18, bottom: 16, width: 7, height: 7, borderRadius: 4, backgroundColor: card.dot }} />
              </PressScale>
            ))}
          </View>
        </FadeIn>
      </ScrollView>
      <BottomBar />
    </View>
  );
}

const iconButton = {
  width: 44, height: 44, borderRadius: 22, backgroundColor: C.cream, alignItems: 'center', justifyContent: 'center',
} as const;
