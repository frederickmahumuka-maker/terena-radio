import React, { createContext, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export const DEFAULTS = {
  domain: '', stream: 'https://panel.prostreamradioht.com:8134/stream', backup: '', youtube: '', facebook: '', instagram: '', tiktok: '',
  whatsapp: '', email: 'foundationterena@gmail.com', paypalEmail: 'yombirothence@gmail.com',
  catalogUrl: '', testimoniesUrl: '',
};
const PIN_KEY = 'terena_pin';
const getStoredPin = () => Platform.OS === 'web'
  ? AsyncStorage.getItem(PIN_KEY)
  : SecureStore.getItemAsync(PIN_KEY);
const storePin = (pin) => Platform.OS === 'web'
  ? AsyncStorage.setItem(PIN_KEY, pin)
  : SecureStore.setItemAsync(PIN_KEY, pin);
const deleteStoredPin = () => Platform.OS === 'web'
  ? AsyncStorage.removeItem(PIN_KEY)
  : SecureStore.deleteItemAsync(PIN_KEY);

export function AppProvider({ children }) {
  const [config, setConfig] = useState(DEFAULTS);
  const [library, setLibrary] = useState([]);
  const [libAdmin, setLibAdmin] = useState(false);
  const [gate, setGate] = useState(null);   // 'config' | 'library' : demande de PIN
  const [panel, setPanel] = useState(false); // panneau de configuration ouvert

  useEffect(() => {
    (async () => {
      try {
        if ((await getStoredPin()) === '1234') await deleteStoredPin();
        const c = await AsyncStorage.getItem('terena_config');
        if (c) {
          const stored = JSON.parse(c);
          setConfig({
            ...DEFAULTS,
            ...stored,
            stream: stored.stream || DEFAULTS.stream,
            email: stored.email || DEFAULTS.email,
            paypalEmail: stored.paypalEmail || DEFAULTS.paypalEmail,
          });
        }
        const l = await AsyncStorage.getItem('terena_library');
        if (l) setLibrary(JSON.parse(l));
      } catch {}
    })();
  }, []);

  const saveConfig = async (c) => { setConfig(c); await AsyncStorage.setItem('terena_config', JSON.stringify(c)); };
  const saveLibrary = async (l) => { setLibrary(l); await AsyncStorage.setItem('terena_library', JSON.stringify(l)); };
  const checkPin = async (p) => p === (await getStoredPin());
  const changePin = (p) => storePin(p);
  const requestAdmin = async (target) => {
    if (target !== 'config') return;
    if (await getStoredPin()) setGate('config');
    else setPanel(true);
  };

  return (
    <Ctx.Provider value={{
      config, saveConfig, library, saveLibrary, libAdmin, setLibAdmin,
      gate, setGate, panel, setPanel, checkPin, changePin, requestAdmin,
    }}>
      {children}
    </Ctx.Provider>
  );
}
