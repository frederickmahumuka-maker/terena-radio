import React, { useEffect, useState } from 'react';
import { View, Text, Modal, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Field, GoldButton } from '../ui';
import { C } from '../theme';
import { useApp } from '../store';
import { KeyboardAwareScrollViewCompat } from '../../components/KeyboardAwareScrollViewCompat';

const FIELDS = [
  ['domain', 'Nom de domaine / Site web', 'https://...'],
  ['stream', 'URL du flux audio principal (Stream)', 'https://...'],
  ['backup', 'URL du flux de secours (optionnel)', 'https://...'],
  ['youtube', 'Lien YouTube / Terena TV', 'https://...'],
  ['facebook', 'Page Facebook', 'https://...'],
  ['instagram', 'Instagram', 'https://...'],
  ['tiktok', 'TikTok', 'https://...'],
  ['whatsapp', 'Numéro WhatsApp (format international)', '+1234567890'],
  ['email', 'Email officiel', 'foundationterena@gmail.com'],
  ['paypalEmail', 'Adresse PayPal pour les dons', 'yombirothence@gmail.com'],
  ['catalogUrl', 'Catalogue MP3 en ligne (JSON, optionnel)', 'https://...'],
  ['testimoniesUrl', 'Témoignages en ligne (JSON, optionnel)', 'https://...'],
];
const URL_KEYS = ['domain', 'stream', 'backup', 'youtube', 'facebook', 'instagram', 'tiktok', 'catalogUrl', 'testimoniesUrl'];
const EMAIL_KEYS = ['email', 'paypalEmail'];

async function testUrl(u) {
  if (!u) return 'vide';
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 6000);
  try {
    const r = await fetch(u, { signal: c.signal });
    clearTimeout(t); c.abort();
    return r.ok ? 'OK' : `erreur ${r.status}`;
  } catch { return 'injoignable'; }
}

export default function AdminGate() {
  const { gate, setGate, panel, setPanel, checkPin, changePin, config, saveConfig } = useApp();
  const insets = useSafeAreaInsets();
  const [pin, setPin] = useState('');
  const [form, setForm] = useState(config);
  const [newPin, setNewPin] = useState('');

  useEffect(() => { if (panel) setForm(config); }, [panel]);

  const submitPin = async () => {
    if (!(await checkPin(pin))) { setPin(''); return Alert.alert('Code incorrect'); }
    setPin(''); setGate(null);
    setPanel(true);
  };

  const test = async () => {
    const [m, b] = await Promise.all([testUrl(form.stream.trim()), testUrl(form.backup.trim())]);
    Alert.alert('Test des flux', `Flux principal : ${m}\nFlux de secours : ${b}`);
  };

  const save = async () => {
    const c = {};
    for (const [k] of FIELDS) c[k] = (form[k] || '').trim();
    const bad = URL_KEYS.find((k) => c[k] && !/^https?:\/\//.test(c[k]));
    if (bad) return Alert.alert('Lien invalide', 'Les liens doivent commencer par https://');
    const badEmail = EMAIL_KEYS.find((k) => c[k] && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c[k]));
    if (badEmail) return Alert.alert('Email invalide', 'Vérifiez l’adresse officielle et l’adresse PayPal.');
    if (newPin === '1234') return Alert.alert('Code refusé', 'Le code 1234 a été supprimé. Choisissez un autre PIN.');
    if (newPin && !/^\d{4,6}$/.test(newPin)) return Alert.alert('Le code PIN doit contenir 4 à 6 chiffres');
    await saveConfig(c);
    if (newPin) await changePin(newPin);
    setNewPin(''); setPanel(false);
    Alert.alert('Modifications enregistrées');
  };

  return (
    <>
      <Modal visible={!!gate} transparent animationType="fade" onRequestClose={() => { setGate(null); setPin(''); }}>
        <View style={{ flex: 1, backgroundColor: '#000a', justifyContent: 'center', padding: 30 }}>
          <View style={{ backgroundColor: C.navy, borderColor: C.gold, borderWidth: 1, borderRadius: 16, padding: 20 }}>
            <Text style={{ color: C.gold2, fontSize: 18, fontWeight: '800', textAlign: 'center' }}>Accès administrateur</Text>
            <Field label="Code PIN" value={pin} onChangeText={setPin} secureTextEntry keyboardType="number-pad" maxLength={6} autoFocus />
            <GoldButton title="VALIDER" onPress={submitPin} />
            <GoldButton title="ANNULER" onPress={() => { setGate(null); setPin(''); }} style={{ opacity: 0.7 }} />
          </View>
        </View>
      </Modal>

      <Modal visible={panel} animationType="slide" onRequestClose={() => setPanel(false)}>
        <KeyboardAwareScrollViewCompat
          style={{ flex: 1, backgroundColor: C.navy }}
          contentContainerStyle={{ padding: 20, paddingTop: insets.top + 20, paddingBottom: insets.bottom + 30 }}
          keyboardShouldPersistTaps="handled"
          bottomOffset={30}
        >
          <Text style={{ color: C.gold2, fontSize: 22, fontWeight: '800', textAlign: 'center' }}>CONFIGURATION ADMIN</Text>
          {FIELDS.map(([k, label, ph]) => (
            <Field key={k} label={label} placeholder={ph} value={form[k]} onChangeText={(v) => setForm({ ...form, [k]: v })}
              keyboardType={k === 'whatsapp' ? 'phone-pad' : EMAIL_KEYS.includes(k) ? 'email-address' : 'url'} />
          ))}
          <Field label="Nouveau code PIN (optionnel, 4 à 6 chiffres)" value={newPin} onChangeText={setNewPin} secureTextEntry keyboardType="number-pad" maxLength={6} />
          <GoldButton title="TESTER LES FLUX" onPress={test} />
          <GoldButton title="ENREGISTRER LES MODIFICATIONS" onPress={save} />
          <GoldButton title="FERMER" onPress={() => setPanel(false)} style={{ opacity: 0.7 }} />
        </KeyboardAwareScrollViewCompat>
      </Modal>
    </>
  );
}
