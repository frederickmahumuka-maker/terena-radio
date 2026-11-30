import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, TextInput, Image, Platform, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { C, GRAD, GOLD } from './theme';
import { useApp } from './store';
import { KeyboardAwareScrollViewCompat } from '../components/KeyboardAwareScrollViewCompat';

// Logo secret : 5 appuis = configuration, 10 appuis = ajout de musique
export function TapLogo({ size = 70, libraryUnlock = false }) {
  const { requestAdmin, setLibAdmin } = useApp();
  const router = useRouter();
  const n = useRef(0);
  const t = useRef(null);
  const onPress = () => {
    n.current += 1;
    clearTimeout(t.current);
    t.current = setTimeout(() => {
      const c = n.current; n.current = 0;
      if (c >= 10 && libraryUnlock) {
        setLibAdmin(true);
        router.navigate('/(tabs)/library');
      }
      else if (c >= 5) requestAdmin('config');
    }, 1200);
  };
  return (
    <TouchableOpacity activeOpacity={1} onPress={onPress} testID="secret-admin-logo" accessibilityLabel="Logo Terena Radio Live">
      <Image source={require('../assets/logo.png')} style={{ width: size * 1.5, height: size }} resizeMode="contain" />
    </TouchableOpacity>
  );
}

export function Screen({ title, children, logoSize = 64, scroll = true, libraryUnlock = false }) {
  const Body = scroll ? KeyboardAwareScrollViewCompat : View;
  const props = scroll
    ? {
        keyboardShouldPersistTaps: 'handled',
        contentContainerStyle: {
          padding: 16,
          paddingTop: Platform.OS === 'web' ? 67 : 16,
          paddingBottom: 112,
        },
      }
    : { style: { flex: 1, padding: 16 } };
  return (
    <LinearGradient colors={GRAD} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <Body {...props}>
          <View style={{ alignItems: 'center', marginBottom: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
              <TapLogo size={logoSize === 110 ? 64 : 48} libraryUnlock={libraryUnlock} />
              <View style={{ marginLeft: 8 }}>
                <Text style={{ color: C.gold2, fontSize: 16, fontWeight: '900', letterSpacing: 1 }}>TERENA</Text>
                <Text style={{ color: C.white, fontSize: 14, fontWeight: '700', letterSpacing: 0.5 }}>RADIO LIVE</Text>
              </View>
            </View>
            {!!title && <Text style={{ color: C.gold2, fontSize: 22, fontWeight: '800', marginTop: 8, textAlign: 'center', letterSpacing: 0.5 }}>{title}</Text>}
          </View>
          {children}
        </Body>
      </SafeAreaView>
    </LinearGradient>
  );
}

export function GoldButton({ title, onPress, style, disabled }) {
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled} activeOpacity={0.85} style={[{ opacity: disabled ? 0.5 : 1, marginTop: 10 }, style]}>
      <LinearGradient colors={GOLD} style={{ paddingVertical: 14, borderRadius: 14, alignItems: 'center' }}>
        <Text style={{ color: C.navy, fontWeight: '800', fontSize: 15, letterSpacing: 0.5 }}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

export function Field({ label, ...p }) {
  return (
    <View style={{ marginTop: 10 }}>
      {!!label && <Text style={{ color: C.white, marginBottom: 4, fontSize: 13 }}>{label}</Text>}
      <TextInput placeholderTextColor={C.muted} autoCapitalize="none"
        style={{ backgroundColor: '#0a2252', borderColor: C.gold, borderWidth: 1, borderRadius: 10, color: C.white, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14 }} {...p} />
    </View>
  );
}

export function Chips({ options, value, onChange }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 8 }}>
      {options.map((o) => {
        const on = o === value;
        return (
          <TouchableOpacity key={o} onPress={() => onChange(o)} style={{ paddingHorizontal: 14, paddingVertical: 7, borderRadius: 18, marginRight: 8, borderWidth: 1, borderColor: C.gold, backgroundColor: on ? C.gold : 'transparent' }}>
            <Text style={{ color: on ? C.navy : C.white, fontWeight: '600', fontSize: 13 }}>{o}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

export const Card = ({ children, style }) => (
  <View style={[{ backgroundColor: C.card, borderColor: C.gold, borderWidth: 1, borderRadius: 14, padding: 14, marginTop: 10 }, style]}>{children}</View>
);
