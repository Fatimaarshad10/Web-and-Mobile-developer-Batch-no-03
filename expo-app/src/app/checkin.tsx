import { useState } from 'react';
import { router } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { Txt as Text } from '../components/ui';
import { supabase } from '../lib/supabase';
import { MOODS, dayKey } from '../lib/moods';

const LEVELS = [20, 40, 60, 80, 100];
const ORANGE = '#F28A3A';

function LevelPicker({ title, value, onChange }: { title: string; value: number; onChange: (v: number) => void }) {
  return (
    <View style={{ gap: 10 }}>
      <Text style={{ fontSize: 17, fontWeight: '600', color: '#4A3B4F' }}>{title}</Text>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {LEVELS.map(level => (
          <Pressable
            key={level}
            accessibilityRole="button"
            accessibilityState={{ selected: value === level }}
            onPress={() => onChange(level)}
            style={{
              flex: 1, paddingVertical: 12, borderRadius: 14, alignItems: 'center',
              backgroundColor: value === level ? ORANGE : '#F7EFEA',
            }}>
            <Text style={{ fontWeight: '600', color: value === level ? 'white' : '#4A3B4F' }}>{level}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export default function Checkin() {
  const [mood, setMood] = useState<string>('calm');
  const [energy, setEnergy] = useState(60);
  const [stress, setStress] = useState(40);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function save() {
    setSaving(true);
    setError('');
    // One check-in per day: saving again today replaces today's row.
    const { error } = await supabase.from('checkins').upsert({ day: dayKey(new Date()), mood, energy, stress });
    setSaving(false);
    if (error) setError(error.message);
    else router.back();
  }

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20, gap: 28 }}>
      <View style={{ gap: 12 }}>
        <Text style={{ fontSize: 17, fontWeight: '600', color: '#4A3B4F' }}>How do you feel today?</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          {MOODS.map(m => (
            <Pressable
              key={m.key}
              accessibilityRole="button"
              accessibilityLabel={m.label}
              accessibilityState={{ selected: mood === m.key }}
              onPress={() => setMood(m.key)}
              style={{
                alignItems: 'center', padding: 8, borderRadius: 18, width: 62,
                backgroundColor: mood === m.key ? '#FCE3CF' : 'transparent',
              }}>
              <Text style={{ fontSize: 34 }}>{m.emoji}</Text>
              <Text style={{ fontSize: 12, color: '#8A7D8F' }}>{m.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <LevelPicker title="Energy" value={energy} onChange={setEnergy} />
      <LevelPicker title="Stress" value={stress} onChange={setStress} />

      {error ? <Text style={{ color: '#C0392B' }}>{error}</Text> : null}

      <Pressable
        accessibilityRole="button"
        disabled={saving}
        onPress={save}
        style={{ backgroundColor: ORANGE, borderRadius: 24, paddingVertical: 16, alignItems: 'center', opacity: saving ? 0.6 : 1 }}>
        <Text style={{ color: 'white', fontSize: 17, fontWeight: '700' }}>{saving ? 'Saving...' : 'Save check-in'}</Text>
      </Pressable>
    </ScrollView>
  );
}
