import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, Pressable, FlatList, ScrollView, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getApods, errorText } from '../api/nasa';
import { Apod, Subject } from '../types';
import { useTheme } from '../context/ThemeContext';
import { daysAgo, shiftDate, weekdayDate, dayParts } from '../utils';
import Header from '../components/Header';
import ListRaw from '../components/ListRaw';
import FastImage from '../components/FastImage';
import IconButton from '../components/IconButton';
import { ErrorView, Loading } from '../components/states';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useSaved } from '../context/SavedContext';

const FILTERS: ('All' | Subject)[] = ['All', 'Nebula', 'Cluster', 'Galaxy', 'Deep field'];
const GLASS_DARK = 'rgba(10,10,30,0.45)';
const GLASS_BORDER = 'rgba(255,255,255,0.35)';

export default function ExploreScreen() {
  const nav = useNavigation<any>();
  const { c } = useTheme();
  const { isSaved, toggleSave } = useSaved();

  const [items, setItems] = useState<Apod[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'All' | Subject>('All');

  const load = useCallback(async () => {
    try {
      setError(null);
      setItems(await getApods(daysAgo(13)));
    } catch (e) {
      setError(errorText(e));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const loadMore = async () => {
    if (loadingMore || !items.length) return;
    setLoadingMore(true);
    try {
      const oldest = items[items.length - 1].date;
      const older = await getApods(shiftDate(oldest, -14), shiftDate(oldest, -1));
      setItems((prev) => [...prev, ...older]);
    } catch {
      // keep what we have; the next scroll to the end will retry
    } finally {
      setLoadingMore(false);
    }
  };

  if (loading) return <Loading />;
  if (error || !items.length) return <ErrorView message={error ?? 'No pictures found.'} onRetry={() => { setLoading(true); load(); }} />;

  const days = items.slice(0, 7);
  const selected = days.find((a) => a.id === selectedId) ?? days[0];
  const list = items.filter((a) => a.id !== selected.id && (filter === 'All' || a.subject === filter));
  const open = (item: Apod) => nav.navigate('Details', { item });

  const header = (
    <View>
      <Header small="Browse the archive" title="Explore" />

      {/* Date strip */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8, paddingHorizontal: 16, paddingTop: 4, paddingBottom: 14 }}>
        {days.map((d) => {
          const on = d.id === selected.id;
          const p = dayParts(d.date);
          return (
            <Pressable
              key={d.id}
              onPress={() => setSelectedId(d.id)}
              accessibilityLabel={`Show ${weekdayDate(d.date)}`}
              style={{
                width: 50,
                paddingVertical: 8,
                borderRadius: 16,
                alignItems: 'center',
                borderWidth: 1,
                borderColor: on ? c.accent : c.border,
                backgroundColor: on ? c.accent : c.card,
              }}>
              <Text allowFontScaling={false} style={{ color: on ? c.onAccent : c.muted, fontSize: 11 }}>
                {p.weekday}
              </Text>
              <Text allowFontScaling={false} style={{ color: on ? c.onAccent : c.text, fontSize: 19, fontWeight: '800', marginVertical: 1 }}>
                {p.day}
              </Text>
              <Text allowFontScaling={false} style={{ color: on ? c.onAccent : c.muted, fontSize: 11 }}>
                {p.month}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Hero for the selected day */}
      <View style={{ paddingHorizontal: 16 }}>
        <Pressable
          onPress={() => open(selected)}
          style={{ height: 420, borderRadius: 32, overflow: 'hidden', backgroundColor: '#0B0C1E' }}>
          <FastImage apod={selected} style={{ position: 'absolute', width: '100%', height: '100%' }} />

          <View style={{ position: 'absolute', top: 14, right: 14 }}>
            <IconButton apod={selected} ActiveIconName="heart" InactiveIconName="heart-outline" />
          </View>

          <View
            style={{
              position: 'absolute',
              left: 12,
              right: 12,
              bottom: 12,
              padding: 18,
              borderRadius: 24,
              backgroundColor: GLASS_DARK,
              borderWidth: 1,
              borderColor: GLASS_BORDER,
            }}>
            <View
              style={{
                alignSelf: 'flex-start',
                paddingVertical: 6,
                paddingHorizontal: 12,
                borderRadius: 999,
                backgroundColor: 'rgba(255,255,255,0.18)',
                borderWidth: 1,
                borderColor: 'rgba(255,255,255,0.3)',
              }}>
              <Text allowFontScaling={false} style={{ color: '#FFF', fontSize: 12, fontWeight: '600' }}>
                {weekdayDate(selected.date)}
              </Text>
            </View>
            <Text
              allowFontScaling={false}
              numberOfLines={3}
              style={{ color: '#FFF', fontSize: 30, lineHeight: 34, fontWeight: '800', letterSpacing: -0.5, marginTop: 12, marginBottom: 8 }}>
              {selected.title}
            </Text>
            <Text
              allowFontScaling={false}
              numberOfLines={2}
              style={{ color: 'rgba(255,255,255,0.88)', fontSize: 14, lineHeight: 20 }}>
              {selected.explanation}
            </Text>
          </View>
        </Pressable>
      </View>

      {/* Subject filter */}
      <Text
        allowFontScaling={false}
        style={{ color: c.text, fontSize: 17, fontWeight: '700', marginTop: 26, marginBottom: 12, marginHorizontal: 16 }}>
        Filter by subject
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8, paddingHorizontal: 16, paddingBottom: 14 }}>
        {FILTERS.map((f) => {
          const on = f === filter;
          return (
            <Pressable
              key={f}
              onPress={() => setFilter(f)}
              style={{
                height: 36,
                paddingHorizontal: 16,
                borderRadius: 999,
                justifyContent: 'center',
                borderWidth: 1,
                borderColor: on ? c.text : c.border,
                backgroundColor: on ? c.text : c.card,
              }}>
              <Text
                allowFontScaling={false}
                style={{ color: on ? c.bg : c.text, fontSize: 13.5, fontWeight: on ? '700' : '500' }}>
                {f}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );

  const empty = (
    <Text allowFontScaling={false} style={{ color: c.muted, fontSize: 14, textAlign: 'center', marginTop: 24 }}>
      No {filter.toLowerCase()} pictures yet. Scroll or try another subject.
    </Text>
  );

  return (
    <FlatList
      style={{ backgroundColor: c.bg }}
      contentContainerStyle={{ paddingBottom: 120 }}
      showsVerticalScrollIndicator={false}
      data={list}
      keyExtractor={(a) => a.id}
      ListHeaderComponent={header}
      ListEmptyComponent={empty}
      renderItem={({ item }) => {
        const saved = isSaved(item.id);
        return (
          <View style={{ paddingHorizontal: 16 }}>
            <ListRaw
              apod={item}
              onPress={() => open(item)}
              right={
                <Pressable
                  onPress={() => toggleSave(item)}
                  hitSlop={6}
                  accessibilityLabel={saved ? 'Remove from saved' : 'Save'}
                  style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name={saved ? 'heart' : 'heart-outline'} size={22} color={saved ? c.heart : c.text} />
                </Pressable>
              }
            />
          </View>
        );
      }}
      ListFooterComponent={loadingMore ? <ActivityIndicator color={c.accent} style={{ marginVertical: 16 }} /> : undefined}
      onEndReachedThreshold={0.5}
      onEndReached={loadMore}
    />
  );
}
