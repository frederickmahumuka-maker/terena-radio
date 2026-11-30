import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAudioPlayer, useAudioPlayerStatus, setAudioModeAsync } from 'expo-audio';
import { C } from './theme';
import { useApp } from './store';

const Ctx = createContext(null);
export const useAudio = () => useContext(Ctx);

export function AudioProvider({ children }) {
  const { config } = useApp();
  const player = useAudioPlayer(null);
  const status = useAudioPlayerStatus(player);
  const [current, setCurrent] = useState(null); // { kind: 'live' | 'file', id, title }
  const [volume, setVol] = useState(1);

  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: true }).catch(() => {});
  }, []);

  const playSource = useCallback((uri, meta) => {
    try {
      player.replace({ uri });
      player.play();
      setCurrent(meta);
      try { player.setActiveForLockScreen(true, { title: meta.title, artist: 'Terena Radio Live' }); } catch {}
    } catch {}
  }, [player]);

  const playLive = () => {
    const url = config.stream || config.backup;
    if (!url) return false;
    playSource(url, { kind: 'live', title: 'Terena Radio Live' });
    return true;
  };
  const toggle = () => (status.playing ? player.pause() : player.play());
  const setVolume = (v) => { player.volume = v; setVol(v); };

  return (
    <Ctx.Provider value={{ current, playing: status.playing, buffering: status.isBuffering, time: status.currentTime, duration: status.duration, volume, playSource, playLive, toggle, setVolume }}>
      {children}
    </Ctx.Provider>
  );
}

function VolumeBar({ value, onChange }) {
  const [w, setW] = useState(1);
  return (
    <Pressable style={{ flex: 1, height: 30, justifyContent: 'center' }}
      onLayout={(e) => setW(e.nativeEvent.layout.width)}
      onPress={(e) => onChange(Math.min(1, Math.max(0, e.nativeEvent.locationX / w)))}>
      <View pointerEvents="none" style={{ height: 4, borderRadius: 2, backgroundColor: '#ffffff33' }}>
        <View style={{ height: 4, borderRadius: 2, width: `${value * 100}%`, backgroundColor: C.gold }} />
      </View>
    </Pressable>
  );
}

export function PlayerBar() {
  const a = useAudio();
  if (!a.current) return null;
  const isFile = a.current.kind === 'file';
  const pct = isFile && a.duration ? Math.min(1, a.time / a.duration) : 0;
  return (
    <View style={{ backgroundColor: '#0a2252', borderColor: C.gold, borderWidth: 1, borderRadius: 30, padding: 8, flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
      <TouchableOpacity onPress={a.toggle} style={{ width: 38, height: 38, borderRadius: 19, borderWidth: 1, borderColor: C.gold, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={a.playing ? 'pause' : 'play'} size={20} color={C.gold2} />
      </TouchableOpacity>
      <View style={{ flex: 1, marginHorizontal: 10 }}>
        <Text numberOfLines={1} style={{ color: C.white, fontSize: 12, fontWeight: '600' }}>{a.buffering ? 'Chargement…' : a.current.title}</Text>
        {isFile && <View style={{ height: 3, backgroundColor: '#ffffff33', marginTop: 4 }}><View style={{ height: 3, width: `${pct * 100}%`, backgroundColor: C.gold }} /></View>}
      </View>
      <Ionicons name="volume-medium" size={18} color={C.muted} />
      <View style={{ width: 80 }}><VolumeBar value={a.volume} onChange={a.setVolume} /></View>
    </View>
  );
}
