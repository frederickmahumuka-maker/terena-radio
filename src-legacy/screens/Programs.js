import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '../ui';
import { C } from '../theme';
import { PROGRAMS } from '../programs';

export default function Programs() {
  return (
    <Screen title="GRILLE DES PROGRAMMES">
      {PROGRAMS.map((p, i) => (
        <View key={i} style={{ backgroundColor: C.white, borderRadius: 12, padding: 14, marginTop: 10, alignItems: 'center' }}>
          <Text style={{ color: C.navy, fontSize: 18, fontWeight: '800' }}>{p.days}</Text>
          <Text style={{ color: C.navy, fontSize: 15, marginTop: 2 }}>{p.time} - {p.title}</Text>
        </View>
      ))}
    </Screen>
  );
}
