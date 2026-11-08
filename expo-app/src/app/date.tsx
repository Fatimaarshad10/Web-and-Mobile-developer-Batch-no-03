import { useState } from 'react';
import { ScrollView } from 'react-native';
import { Host, DatePicker } from '@expo/ui/swift-ui';

export default function DateScreen() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 16 }}>
      <Host matchContents={{ vertical: true }} style={{ width: '100%' }}>
        <DatePicker
          title="Pick a date"
          selection={selectedDate}
          displayedComponents={['date']}
          onDateChange={setSelectedDate}
        />
      </Host>
    </ScrollView>
  );
}
