import React from 'react';
import { View, Text, Pressable, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useSaved } from '../context/SavedContext';
import { useTheme } from '../context/ThemeContext';
import { font } from '../theme';
import Header from '../components/Header';
import { Loading } from '../components/states';
import ListRaw from '../components/ListRaw';

function Stat({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <View style={{ flex: 1, padding: 16, borderRadius: 24, backgroundColor: color }}>
      <Text allowFontScaling={false} style={{ color: '#FFF', fontFamily: font.display, fontSize: 32 }}>{value}</Text>
      <Text allowFontScaling={false} style={{ color: 'rgba(255,255,255,0.92)', fontFamily: font.body, fontSize: 13 }}>{label}</Text>
    </View>
  );
}

export default function SavedScreen() {
  const nav = useNavigation<any>();
  const { c } = useTheme();
  const { saved, loaded, toggleSave } = useSaved();
  if (!loaded) return <Loading />;

  const subjects = new Set(saved.map((a) => a.subject).filter((s) => s !== 'Other')).size;

  return (
    <FlatList
      style={{ backgroundColor: c.bg }}
      contentContainerStyle={{ paddingBottom: 110 }}
      data={saved}
      keyExtractor={(a) => a.id}
      ListHeaderComponent={
        <View>
          <Header small="Your collection" title="Saved" />
          <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 20, paddingTop: 8, marginBottom: 16 }}>
            <Stat value={saved.length} label="discoveries saved" color={c.statA} />
            <Stat value={subjects} label="subjects explored" color={c.statB} />
          </View>
        </View>
      }
      ListEmptyComponent={
        <View style={{ marginHorizontal: 20, paddingVertical: 40, paddingHorizontal: 22, borderRadius: 28, borderWidth: 1.5, borderStyle: 'dashed', borderColor: c.border, alignItems: 'center' }}>
          <Text allowFontScaling={false} style={{ color: c.text, fontFamily: font.bold, fontSize: 20, marginBottom: 6 }}>Nothing saved yet</Text>
          <Text allowFontScaling={false} style={{ color: c.muted, fontFamily: font.body, fontSize: 15, textAlign: 'center' }}>Tap the heart on any picture to keep it here.</Text>
          <Pressable onPress={() => nav.navigate('Explore')} style={{ marginTop: 16, paddingVertical: 14, paddingHorizontal: 20, borderRadius: 18, backgroundColor: c.accent }}>
            <Text allowFontScaling={false} style={{ color: c.onAccent, fontFamily: font.semi, fontSize: 15 }}>Explore pictures</Text>
          </Pressable>
        </View>
      }
      renderItem={({ item }) => (
        <View style={{ paddingHorizontal: 20 }}>
          <ListRaw
            apod={item}
            onPress={() => nav.navigate('Details', { item })}
            right={
              <Pressable onPress={() => toggleSave(item)} accessibilityLabel="Remove from saved" style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name="heart" size={22} color={c.heart} />
              </Pressable>
            }
          />
        </View>
      )}
    />
  );
}