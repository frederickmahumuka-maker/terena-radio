import React from 'react';
import { Text, View, TouchableOpacity, Linking, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { Screen, Card } from '../ui';
import { C } from '../theme';
import { useApp } from '../store';

export default function Contact() {
  const { config: c } = useApp();
  const items = [
    c.whatsapp && ['logo-whatsapp', 'WhatsApp (prières & messages)', `https://wa.me/${c.whatsapp.replace(/\D/g, '')}`, c.whatsapp],
    c.email && ['mail', 'Email officiel', `mailto:${c.email}`, c.email],
    c.youtube && ['logo-youtube', 'YouTube / Terena TV', c.youtube, c.youtube],
    c.facebook && ['logo-facebook', 'Facebook', c.facebook, c.facebook],
    c.instagram && ['logo-instagram', 'Instagram', c.instagram, c.instagram],
    c.tiktok && ['logo-tiktok', 'TikTok', c.tiktok, c.tiktok],
    c.domain && ['globe-outline', 'Site web', c.domain, c.domain],
  ].filter(Boolean);

  return (
    <Screen title="CONTACT">
      {items.length === 0 && !c.paypalEmail && <Text style={{ color: C.muted, textAlign: 'center', marginTop: 20 }}>Les coordonnées seront bientôt disponibles.</Text>}
      {items.map(([icon, label, url, detail]) => (
        <TouchableOpacity key={label} onPress={() => Linking.openURL(url).catch(() => Alert.alert('Lien impossible à ouvrir'))}>
          <Card style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name={icon} size={26} color={C.gold2} />
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={{ color: C.white, fontSize: 16, fontWeight: '600' }}>{label}</Text>
              <Text style={{ color: C.muted, fontSize: 13, marginTop: 3 }}>{detail}</Text>
            </View>
          </Card>
        </TouchableOpacity>
      ))}
      {!!c.paypalEmail && (
        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="heart-outline" size={26} color={C.gold2} />
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={{ color: C.white, fontSize: 16, fontWeight: '700' }}>Soutenir le ministère</Text>
              <Text style={{ color: C.muted, fontSize: 13, marginTop: 3 }}>Compte PayPal : {c.paypalEmail}</Text>
            </View>
          </View>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Copier l’adresse PayPal"
            testID="copy-paypal-email"
            onPress={async () => {
              await Clipboard.setStringAsync(c.paypalEmail);
              Alert.alert('Adresse PayPal copiée', 'Ouvrez PayPal et utilisez cette adresse pour envoyer votre soutien.');
            }}
            style={{ marginTop: 14, paddingVertical: 11, borderRadius: 10, backgroundColor: C.gold, alignItems: 'center' }}
          >
            <Text style={{ color: C.navy, fontWeight: '800' }}>COPIER L’ADRESSE PAYPAL</Text>
          </TouchableOpacity>
        </Card>
      )}
    </Screen>
  );
}
