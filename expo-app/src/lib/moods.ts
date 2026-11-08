export const MOODS = [
  { key: 'sad', emoji: '😢', label: 'Sad' },
  { key: 'low', emoji: '😕', label: 'Low' },
  { key: 'okay', emoji: '😐', label: 'Okay' },
  { key: 'calm', emoji: '🙂', label: 'Calm' },
  { key: 'happy', emoji: '😄', label: 'Happy' },
] as const;

export type Checkin = { day: string; mood: string; energy: number; stress: number };

// Local calendar day as YYYY-MM-DD (toISOString would give the UTC day).
export function dayKey(d: Date) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
