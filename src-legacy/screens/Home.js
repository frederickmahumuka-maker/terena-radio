import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert, Animated, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import { Screen } from '../ui';
import { C, GOLD, LIVE_LIGHTS } from '../theme';
import { useApp } from '../store';
import { useAudio, PlayerBar } from '../audio';

function LiveGlow({ active }) {
  const phase = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0)).current;
  const color = phase.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: LIVE_LIGHTS,
  });
  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.18] });
  const opacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.42, 0.08] });

  useEffect(() => {
    if (!active) {
      phase.stopAnimation();
      pulse.stopAnimation();
      phase.setValue(0);
      pulse.setValue(0);
      return;
    }
    const colors = Animated.loop(Animated.timing(phase, {
      toValue: 1, duration: 5200, useNativeDriver: false,
    }));
    const breathing = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1, duration: 1500, useNativeDriver: false }),
      Animated.timing(pulse, { toValue: 0, duration: 1500, useNativeDriver: false }),
    ]));
    colors.start();
    breathing.start();
    return () => { colors.stop(); breathing.stop(); };
  }, [active, phase, pulse]);

  if (!active) return null;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', width: 228, height: 228, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={{
        position: 'absolute', width: 220, height: 220, borderRadius: 110,
        borderWidth: 3, borderColor: color, opacity, transform: [{ scale }],
      }} />
      <Animated.View style={{
        position: 'absolute', width: 202, height: 202, borderRadius: 101,
        backgroundColor: color, opacity: 0.13,
      }} />
    </View>
  );
}

function DoveFlight({ active }) {
  const { width } = useWindowDimensions();
  const flight = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!active) {
      flight.stopAnimation();
      flight.setValue(0);
      return;
    }
    const animation = Animated.loop(Animated.timing(flight, {
      toValue: 1, duration: 4800, useNativeDriver: true,
    }));
    animation.start();
    return () => animation.stop();
  }, [active, flight]);

  const translateX = flight.interpolate({
    inputRange: [0, 1],
    outputRange: [-76, width + 76],
  });
  const wingTilt = flight.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: ['-12deg', '9deg', '-12deg', '9deg', '-12deg'],
  });

  return (
    <View pointerEvents="none" style={{ height: 48, overflow: 'hidden', justifyContent: 'center', marginTop: 10 }}>
      {active && (
        <Animated.View style={{ transform: [{ translateX }] }}>
          <Svg width={60} height={42} viewBox="0 0 100 70">
            <Path d="M4 48 C18 39 28 27 37 10 C40 4 46 6 46 12 C47 19 43 27 39 32 C51 24 63 14 75 8 C81 5 86 10 82 16 C76 26 68 35 60 41 C73 35 85 32 96 31 C102 31 104 38 98 42 C84 51 67 57 50 58 C33 60 17 56 4 48Z" fill={C.white} />
            <Path d="M39 33 C32 26 27 18 24 9 C22 4 27 2 31 5 C39 12 45 23 47 34Z" fill={C.gold2} />
            <Path d="M4 48 L0 57 L16 54Z" fill={C.gold2} />
          </Svg>
        </Animated.View>
      )}
    </View>
  );
}

function RotatingLogoBackground({ active }) {
  const { width } = useWindowDimensions();
  const rotation = useRef(new Animated.Value(0)).current;
  const logoWidth = Math.min(width * 0.92, 430);

  useEffect(() => {
    rotation.stopAnimation();
    if (!active) {
      rotation.setValue(0);
      return;
    }

    const spin = Animated.loop(Animated.timing(rotation, {
      toValue: 1,
      duration: 18000,
      useNativeDriver: true,
    }));
    spin.start();
    return () => spin.stop();
  }, [active, rotation]);

  const rotate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.Image
      source={require('../../assets/logo.png')}
      resizeMode="contain"
      pointerEvents="none"
      accessible={false}
      style={{
        position: 'absolute',
        top: 158,
        alignSelf: 'center',
        width: logoWidth,
        height: logoWidth * (354 / 516),
        opacity: active ? 0.15 : 0.08,
        transform: [{ rotate }],
      }}
    />
  );
}

function Wave({ active }) {
  const bars = useRef([...Array(32)].map(() => new Animated.Value(0.3))).current;
  useEffect(() => {
    if (!active) { bars.forEach((b) => b.setValue(0.3)); return; }
    const loops = bars.map((b) => Animated.loop(Animated.sequence([
      Animated.timing(b, { toValue: 0.2 + Math.random() * 0.8, duration: 300 + Math.random() * 400, useNativeDriver: true }),
      Animated.timing(b, { toValue: 0.15 + Math.random() * 0.5, duration: 300 + Math.random() * 400, useNativeDriver: true }),
    ])));
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, [active]);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 70, marginVertical: 18 }}>
      {bars.map((b, i) => (
        <Animated.View key={i} style={{ width: 4, height: 60, marginHorizontal: 2, borderRadius: 2, backgroundColor: C.gold, opacity: 0.85, transform: [{ scaleY: b }] }} />
      ))}
    </View>
  );
}

export default function Home() {
  const { config } = useApp();
  const a = useAudio();
  const isLive = a.current?.kind === 'live';
  const liveActive = isLive && a.playing;
  const hasStream = !!(config.stream || config.backup);

  const onLive = () => {
    if (isLive) return a.toggle();
    if (!a.playLive()) Alert.alert('Diffusion prochainement disponible', 'Le flux audio est en cours de configuration.');
  };

  return (
    <Screen logoSize={110}>
      <RotatingLogoBackground active={liveActive} />
      <Text style={{ color: C.gold2, fontSize: 13, textAlign: 'center', marginTop: 4 }}>La voix du Temple de la Repentance des Nations</Text>

      <DoveFlight active={liveActive} />
      <TouchableOpacity onPress={onLive} activeOpacity={0.85} testID="live-toggle" accessibilityRole="button" accessibilityLabel={liveActive ? 'Mettre la radio en pause' : 'Écouter la radio en direct'} style={{ alignSelf: 'center', marginTop: 28 }}>
        <View style={{ width: 228, height: 228, alignItems: 'center', justifyContent: 'center' }}>
          <LiveGlow active={liveActive} />
          <LinearGradient colors={GOLD} style={{ width: 190, height: 190, borderRadius: 95, alignItems: 'center', justifyContent: 'center', padding: 8 }}>
            <View style={{ width: '100%', height: '100%', borderRadius: 90, backgroundColor: C.navy, alignItems: 'center', justifyContent: 'center' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: liveActive ? LIVE_LIGHTS[1] : C.red, marginRight: 8 }} />
                <Text style={{ color: C.white, fontSize: 38, fontWeight: '900' }}>LIVE</Text>
              </View>
              <Text style={{ color: C.gold2, fontSize: 12, marginTop: 6 }}>{liveActive ? 'PAUSE' : 'EN DIRECT / ON AIR'}</Text>
            </View>
          </LinearGradient>
        </View>
      </TouchableOpacity>

      <Wave active={liveActive} />
      <Text style={{ color: C.muted, textAlign: 'center', fontSize: 12 }}>
        {!hasStream ? 'Diffusion prochainement disponible' : isLive && a.playing ? 'Diffusion en cours / Currently Broadcasting' : 'Appuyez sur LIVE pour écouter le direct'}
      </Text>
      <PlayerBar />
    </Screen>
  );
}
