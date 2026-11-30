import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Alert, Linking } from 'react-native';
import { Screen, Field, Chips, GoldButton, Card } from '../ui';
import { C } from '../theme';
import { useApp } from '../store';

const CATS = ['Santé', 'Famille', 'Protection', 'Travail', 'Voyage', 'Autre'];

export default function Prayers() {
  const { config } = useApp();
  const [tab, setTab] = useState('prayer');
  const [name, setName] = useState('');
  const [cat, setCat] = useState(CATS[0]);
  const [msg, setMsg] = useState('');
  const [list, setList] = useState([]);

  useEffect(() => {
    if (!config.testimoniesUrl) { setList([]); return; }
    fetch(config.testimoniesUrl).then((r) => r.json()).then((d) => setList(Array.isArray(d) ? d : [])).catch(() => setList([]));
  }, [config.testimoniesUrl]);

  const isPrayer = tab === 'prayer';
  const send = async () => {
    if (!name.trim() || !msg.trim()) return Alert.alert('Veuillez renseigner votre nom et votre message.');
    const label = isPrayer ? 'Demande de prière' : 'Témoignage';
    const text = `${label}\nNom : ${name.trim()}\nCatégorie : ${cat}\n\n${msg.trim()}`;
    let url = null;
    if (config.whatsapp) url = `https://wa.me/${config.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
    else if (config.email) url = `mailto:${config.email}?subject=${encodeURIComponent(label)}&body=${encodeURIComponent(text)}`;
    if (!url) return Alert.alert('Envoi bientôt disponible', 'Les coordonnées du ministère sont en cours de configuration.');
    try { await Linking.openURL(url); setMsg(''); } catch { Alert.alert('Impossible d\u2019ouvrir WhatsApp ou la messagerie.'); }
  };

  return (
    <Screen title="PRIÈRES & TÉMOIGNAGES">
      <View style={{ flexDirection: 'row', borderBottomWidth: 1, borderColor: C.gold }}>
        {[['prayer', 'Envoyer une prière'], ['testimony', 'Partager un témoignage']].map(([k, l]) => (
          <TouchableOpacity key={k} onPress={() => setTab(k)} style={{ flex: 1, paddingVertical: 10, borderBottomWidth: 3, borderColor: tab === k ? C.gold : 'transparent' }}>
            <Text style={{ color: tab === k ? C.white : C.muted, fontWeight: '700', textAlign: 'center' }}>{l}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Field label="Nom complet" placeholder="Entrez votre nom..." value={name} onChangeText={setName} autoCapitalize="words" />
      <Text style={{ color: C.white, marginTop: 10, fontSize: 13 }}>Catégorie</Text>
      <Chips options={CATS} value={cat} onChange={setCat} />
      <Field label={isPrayer ? 'Votre demande de prière' : 'Votre message (ce que Dieu a fait pour vous)'} placeholder="Écrivez ici..." value={msg} onChangeText={setMsg} multiline numberOfLines={5} textAlignVertical="top" autoCapitalize="sentences" />
      <GoldButton title="ENVOYER" onPress={send} />

      <Text style={{ color: C.gold2, fontWeight: '800', marginTop: 24 }}>TÉMOIGNAGES RÉCENTS & PRIÈRES</Text>
      {list.length === 0 && <Text style={{ color: C.muted, marginTop: 10 }}>Aucun témoignage publié pour le moment.</Text>}
      {list.map((it, i) => (
        <Card key={i}>
          <Text style={{ color: C.gold2, fontWeight: '800', fontSize: 15 }}>{it.name} — {it.type === 'prayer' ? 'Demande de prière' : 'Témoignage'}</Text>
          <Text style={{ color: C.white, marginTop: 4 }}>{it.text}</Text>
        </Card>
      ))}
    </Screen>
  );
}
