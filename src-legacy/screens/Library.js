import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, Modal, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system/legacy';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, Field, Chips, GoldButton, Card } from '../ui';
import { C } from '../theme';
import { useApp } from '../store';
import { useAudio, PlayerBar } from '../audio';
import { KeyboardAwareScrollViewCompat } from '../../components/KeyboardAwareScrollViewCompat';

const CATS = ['Prédications', 'Prières', 'Chants & Louanges', 'Enregistrements'];
const mb = (b) => (b ? `${(b / 1048576).toFixed(1)} MB` : '');

export default function Library() {
  const { config, library, saveLibrary, libAdmin, setLibAdmin } = useApp();
  const insets = useSafeAreaInsets();
  const a = useAudio();
  const [remote, setRemote] = useState([]);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Tous');
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [newCat, setNewCat] = useState(CATS[0]);
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (!config.catalogUrl) { setRemote([]); return; }
    fetch(config.catalogUrl).then((r) => r.json())
      .then((d) => setRemote((Array.isArray(d) ? d : []).map((x, i) => ({ id: 'r' + i, remote: true, ...x }))))
      .catch(() => setRemote([]));
  }, [config.catalogUrl]);

  const items = useMemo(() => [...library, ...remote].filter((i) =>
    (cat === 'Tous' || i.category === cat) && i.title.toLowerCase().includes(q.toLowerCase())), [library, remote, q, cat]);
  const used = library.reduce((s, i) => s + (i.size || 0), 0);

  const reset = () => { setOpen(false); setTitle(''); setUrl(''); };
  const save = async () => {
    if (!title.trim()) return Alert.alert('Titre requis');
    if (!/^https?:\/\//i.test(url.trim())) return Alert.alert('Lien MP3 requis', 'Entrez un lien direct commençant par https:// ou http://.');
    const id = String(Date.now());
    await saveLibrary([{ id, title: title.trim(), category: newCat, uri: url.trim(), size: 0, local: false }, ...library]);
    reset();
  };
  const remove = (it) => Alert.alert('Supprimer', `Supprimer « ${it.title} » ?`, [
    { text: 'Annuler', style: 'cancel' },
    { text: 'Supprimer', style: 'destructive', onPress: async () => {
      if (it.local) await FileSystem.deleteAsync(it.uri, { idempotent: true }).catch(() => {});
      saveLibrary(library.filter((x) => x.id !== it.id));
    } },
  ]);

  return (
    <Screen title="BIBLIOTHÈQUE MP3 & PODCASTS" libraryUnlock>
      <Field placeholder="Rechercher un fichier..." value={q} onChangeText={setQ} />
      <Text style={{ color: C.muted, fontSize: 12, marginTop: 8 }}>Les pistes sont lues depuis leur lien MP3 : l’application n’enregistre pas les fichiers sur l’appareil.</Text>
      {!!used && <Text style={{ color: C.muted, fontSize: 11, marginTop: 4 }}>Anciens fichiers locaux : {mb(used)}</Text>}
      <Chips options={['Tous', ...CATS]} value={cat} onChange={setCat} />

      {items.length === 0 && <Text style={{ color: C.muted, textAlign: 'center', marginTop: 20 }}>Aucun fichier pour le moment.</Text>}
      {items.map((it) => {
        const playing = a.current?.id === it.id && a.playing;
        return (
          <Card key={it.id} style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity onPress={() => (a.current?.id === it.id ? a.toggle() : a.playSource(it.uri || it.url, { kind: 'file', id: it.id, title: it.title }))}
              style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={playing ? 'pause' : 'play'} size={22} color={C.navy} />
            </TouchableOpacity>
            <View style={{ flex: 1, marginHorizontal: 12 }}>
              <Text style={{ color: C.white, fontWeight: '700', fontSize: 15 }}>{it.title}</Text>
              <Text style={{ color: C.gold2, fontSize: 12 }}>{it.category}</Text>
              {!!it.size && <Text style={{ color: C.muted, fontSize: 11 }}>{mb(it.size)}</Text>}
            </View>
            {libAdmin && !it.remote && (
              <TouchableOpacity onPress={() => remove(it)}><Ionicons name="trash-outline" size={20} color={C.muted} /></TouchableOpacity>
            )}
          </Card>
        );
      })}

      <PlayerBar />
      {libAdmin && (
        <>
          <Text style={{ color: C.gold2, marginTop: 14, textAlign: 'center', fontSize: 12 }}>Accès ouvert par 10 appuis sur le logo. Ajout par lien MP3 uniquement.</Text>
          <GoldButton title="+ AJOUTER UN LIEN MP3" onPress={() => setOpen(true)} />
          <GoldButton title="QUITTER LE MODE ADMIN" onPress={() => setLibAdmin(false)} style={{ opacity: 0.8 }} />
        </>
      )}

      <Modal visible={open} animationType="slide" onRequestClose={reset}>
        <KeyboardAwareScrollViewCompat
          style={{ flex: 1, backgroundColor: C.navy }}
          contentContainerStyle={{ padding: 20, paddingTop: insets.top + 20, paddingBottom: insets.bottom + 30 }}
          keyboardShouldPersistTaps="handled"
          bottomOffset={24}
        >
          <Text style={{ color: C.gold2, fontSize: 20, fontWeight: '800' }}>Ajouter un fichier MP3</Text>
          <Text style={{ color: C.muted, marginTop: 8, lineHeight: 20 }}>Collez un lien direct vers le MP3 hébergé en ligne. Seul le titre et le lien sont enregistrés.</Text>
          <Field testID="library-mp3-url" label="Lien direct MP3 (https://…)" value={url} onChangeText={setUrl} keyboardType="url" />
          <Field testID="library-mp3-title" label="Titre" value={title} onChangeText={setTitle} autoCapitalize="sentences" />
          <Text style={{ color: C.white, marginTop: 12 }}>Catégorie</Text>
          <Chips options={CATS} value={newCat} onChange={setNewCat} />
          <GoldButton title="ENREGISTRER" onPress={save} />
          <GoldButton title="ANNULER" onPress={reset} style={{ opacity: 0.7 }} />
        </KeyboardAwareScrollViewCompat>
      </Modal>
    </Screen>
  );
}
