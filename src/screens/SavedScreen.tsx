import React from 'react';
import { View, Text, Pressable, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useSaved } from '../context/SavedContext';
import { useTheme } from '../context/ThemeContext';
import Header from '../components/Header';
import Card from '../components/Card';
import { Loading } from '../components/states';
import ListRaw from '../components/ListRaw';

function Stat({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <View
      style={{
        flex: 1,
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 22,
        backgroundColor: color,
      }}>
      <Text allowFontScaling={false} style={{ color: '#FFF', fontSize: 30, fontWeight: '800' }}>
        {value}
      </Text>
      <Text allowFontScaling={false} style={{ color: 'rgba(255,255,255,0.92)', fontSize: 13, fontWeight: '600', marginTop: 2 }}>
        {label}
      </Text>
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
      contentContainerStyle={{ paddingBottom: 120 }}
      showsVerticalScrollIndicator={false}
      data={saved}
      keyExtractor={(a) => a.id}
      ListHeaderComponent={
        <View>
          <Header small="Your collection" title="Saved" />
          {saved.length > 0 && (
            <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 16, paddingTop: 4, marginBottom: 16 }}>
              <Stat
                value={saved.length}
                label={saved.length === 1 ? 'discovery saved' : 'discoveries saved'}
                color={c.statA}
              />
              <Stat
                value={subjects}
                label={subjects === 1 ? 'subject explored' : 'subjects explored'}
                color={c.statB}
              />
            </View>
          )}
        </View>
      }
      ListEmptyComponent={
        <Card style={{ marginHorizontal: 16, marginTop: 8, paddingVertical: 36, paddingHorizontal: 22, borderRadius: 28, alignItems: 'center' }}>
          <Ionicons name="heart-outline" size={36} color={c.heart} />
          <Text allowFontScaling={false} style={{ color: c.text, fontSize: 19, fontWeight: '700', marginTop: 10, marginBottom: 6 }}>
            Your sky is empty, for now
          </Text>
          <Text allowFontScaling={false} style={{ color: c.muted, fontSize: 14.5, lineHeight: 21, textAlign: 'center' }}>
            Tap the heart on any picture and it will wait for you here, even offline.
          </Text>
          <Pressable
            onPress={() => nav.navigate('Explore')}
            style={{ marginTop: 18, paddingVertical: 13, paddingHorizontal: 22, borderRadius: 999, backgroundColor: c.accent }}>
            <Text allowFontScaling={false} style={{ color: c.onAccent, fontSize: 15, fontWeight: '700' }}>
              Explore the archive
            </Text>
          </Pressable>
        </Card>
      }
      renderItem={({ item }) => (
        <View style={{ paddingHorizontal: 16 }}>
          <ListRaw
            apod={item}
            onPress={() => nav.navigate('Details', { item })}
            right={
              <Pressable
                onPress={() => toggleSave(item)}
                hitSlop={6}
                accessibilityLabel="Remove from saved"
                style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name="heart" size={22} color={c.heart} />
              </Pressable>
            }
          />
        </View>
      )}
    />
  );
}
