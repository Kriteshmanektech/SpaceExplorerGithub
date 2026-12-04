import React from 'react';
import { View, Text, Pressable, ScrollView, Image, StyleSheet, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useSaved } from '../context/SavedContext';
import { useTheme } from '../context/ThemeContext';
import { font } from '../theme';
import { longDate } from '../utils';
import FastImage from '../components/FastImage';
import Distance from '../components/Distance';

export default function DetailsScreen({ route, navigation }: any) {
  const a = route.params.item;
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const { isSaved, toggleSave } = useSaved();
  const saved = isSaved(a.id);

  return (
    <View style={{ flex: 1, backgroundColor: '#0B0C1E' }}>
      {/* blurred picture behind the sheet */}
      {a.imageUrl && <Image source={{ uri: a.imageUrl }} blurRadius={18} style={StyleSheet.absoluteFill} />}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(5,6,20,0.58)' }]} />

      <View style={{ flex: 1, marginTop: insets.top + 12, borderTopLeftRadius: 34, borderTopRightRadius: 34, overflow: 'hidden', backgroundColor: c.sheet }}>
        <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
          <FastImage apod={a} style={{ width: '100%', height: 321 }} />

          <View style={{ padding: 22 }}>
            <View style={{ alignSelf: 'flex-start', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999, backgroundColor: c.card }}>
              <Text allowFontScaling={false} style={{ color: c.text, fontFamily: font.semi, fontSize: 12 }}>{longDate(a.date)}</Text>
            </View>
            <Text allowFontScaling={false} style={{ color: c.text, fontFamily: font.display, fontSize: 30, lineHeight: 31, marginVertical: 12 }}>{a.title}</Text>
            <Distance apod={a} />
            <Text allowFontScaling={false} style={{ color: c.text, fontFamily: font.serif, fontSize: 16.5, lineHeight: 26, marginTop: 16 }}>{a.explanation}</Text>
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 20 }}>
              <Pressable onPress={() => toggleSave(a)}
                style={{ flex: 1, height: 52, borderRadius: 18, backgroundColor: c.accent, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <Ionicons name={saved ? 'heart' : 'heart-outline'} size={20} color={c.onAccent} />
                <Text allowFontScaling={false} style={{ color: c.onAccent, fontFamily: font.semi, fontSize: 15 }}>{saved ? 'Saved' : 'Save'}</Text>
              </Pressable>
              <Pressable onPress={() => navigation.goBack()}
                style={{ flex: 1, height: 52, borderRadius: 18, backgroundColor: c.card, borderWidth: 1, borderColor: c.border, alignItems: 'center', justifyContent: 'center' }}>
                <Text allowFontScaling={false} style={{ color: c.text, fontFamily: font.semi, fontSize: 15 }}>Close</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>

        {/* close (X) — fixed in the top-right corner, stays visible while scrolling */}
        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Close"
          style={({ pressed }) => ({
            position: 'absolute', top: 14, right: 14,
            width: 40, height: 40, borderRadius: 20,
            backgroundColor: 'rgba(10,10,30,0.55)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)',
            alignItems: 'center', justifyContent: 'center',
            opacity: pressed ? 0.6 : 1,
          })}>
          <Ionicons name="close" size={22} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}