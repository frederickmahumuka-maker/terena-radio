import React from 'react';
import { Image, Text, View } from 'react-native';
import { Screen, Card } from '../ui';
import { C } from '../theme';

const MISSION = [
  'Prêcher l’Évangile de Jésus-Christ et appeler les hommes à la repentance.',
  'Conduire les âmes vers le salut et une véritable communion avec Dieu.',
  'Encourager une vie de prière, de sainteté et de consécration.',
  'Accompagner les personnes dans leur restauration spirituelle.',
  'Former des disciples enracinés dans la Parole de Dieu.',
  'Contribuer à l’éveil spirituel et à la transformation des nations.',
];

export default function Settings() {
  return (
    <Screen title="LE MINISTÈRE TERENA">
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <Image
          source={require('../../assets/images/founder.png')}
          accessibilityLabel="Portrait du Prophète Parfait Yombi et identité du ministère TERENA"
          style={{ width: '100%', height: 520, backgroundColor: C.navy }}
          resizeMode="contain"
        />
      </Card>
      <Card>
        <Text style={{ color: C.gold2, fontSize: 17, fontWeight: '800' }}>Temple de la Repentance des Nations</Text>
        <Text style={{ color: C.muted, marginTop: 5 }}>Un ministère de restauration, de repentance et de transformation des vies.</Text>
        <Text style={{ color: C.white, marginTop: 12, lineHeight: 22 }}>
          TERENA est une œuvre chrétienne évangélique fondée sur la repentance, la foi en Jésus-Christ, la prière et la restauration spirituelle. Sa vision est de ramener chacun à une relation authentique avec Dieu et de contribuer à la transformation des familles, des communautés et des nations.
        </Text>
      </Card>
      <Card>
        <Text style={{ color: C.gold2, fontSize: 17, fontWeight: '800' }}>Notre mission</Text>
        {MISSION.map((item) => (
          <View key={item} style={{ flexDirection: 'row', marginTop: 10 }}>
            <Text style={{ color: C.gold2, marginRight: 9 }}>•</Text>
            <Text style={{ color: C.white, flex: 1, lineHeight: 21 }}>{item}</Text>
          </View>
        ))}
      </Card>
      <Card>
        <Text style={{ color: C.gold2, fontSize: 17, fontWeight: '800' }}>Notre vision</Text>
        <Text style={{ color: C.white, marginTop: 9, lineHeight: 22 }}>
          Voir des vies transformées par l’Évangile, des familles restaurées, des communautés renouvelées et des nations qui se tournent vers Dieu.
        </Text>
      </Card>
      <Card>
        <Text style={{ color: C.gold2, fontSize: 17, fontWeight: '800' }}>Le Prophète Parfait Yombi</Text>
        <Text style={{ color: C.muted, marginTop: 4 }}>Fondateur et leader du Ministère Temple de la Repentance des Nations</Text>
        <Text style={{ color: C.white, marginTop: 10, lineHeight: 22 }}>
          Son engagement porte sur la repentance, la restauration des âmes et le retour à Dieu. Il conduit cette œuvre autour de la prière, de l’enseignement biblique et de la consécration, avec le désir de voir les vies et les familles renouvelées.
        </Text>
      </Card>
      <Text style={{ color: C.muted, textAlign: 'center', marginTop: 20, fontSize: 12 }}>© 2024 Terena Ministries - Tous droits réservés{'\n'}Version 1.0.0</Text>
    </Screen>
  );
}
