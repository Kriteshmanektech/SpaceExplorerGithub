import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, Pressable, FlatList, ScrollView, ActivityIndicator, useWindowDimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getApods, errorText } from '../api/nasa';
import { Apod, Subject } from '../types';
import { useTheme } from '../context/ThemeContext';
import { daysAgo, shiftDate, shortDate } from '../utils';
import Header from '../components/Header';
import GridCard from '../components/GridCard';
import { ErrorView, Loading } from '../components/states';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useSaved } from '../context/SavedContext';

const FILTERS: ('All' | Subject)[] = ['All', 'Nebula', 'Cluster', 'Galaxy', 'Deep field'];

export default function ExploreScreen() {
  const nav = useNavigation<any>();
  const { c } = useTheme();
  const { width } = useWindowDimensions();
  const { saved, isSaved, toggleSave } = useSaved();
  console.log('saved', saved);
  
  // fixed width so a lone last tile doesn't stretch across the row
  const tileWidth = width / 2.3;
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

    } finally {
      setLoadingMore(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={() => { setLoading(true); load(); }} />;

  const days = items.slice(0, 6);
  const selected = days[0];
  const rest = items.filter((a) => a.id !== selected?.id);
  const list = rest.filter((a) => filter === 'All' || a.subject === filter);


  const counts = rest.reduce<Record<string, number>>((acc, a) => {
    acc[a.subject] = (acc[a.subject] ?? 0) + 1;
    return acc;
  }, { All: rest.length });

  const open = (item: Apod) => nav.navigate('Details', { item });

  const header = (
    <View>
      <Header small="Browse the archive" title="Explore" />

      {/* subject filter */}
      <Text 
        allowFontScaling={false} 
        style={{ 
          color: c.text,  
          fontSize: 18, 
          marginTop: 26, 
          marginBottom: 12, 
          marginHorizontal: 20 
          }}>
            Filter by subject
          </Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        contentContainerStyle={{ 
          gap: 8, 
          paddingHorizontal: 20, 
          paddingBottom: 14 
        }}>
        {FILTERS.map((f) => {
          const on = f === filter;
          return (
            <Pressable key={f} onPress={() => setFilter(f)}
              style={{
                height: 40, 
                paddingHorizontal: 16, 
                borderRadius: 999, 
                justifyContent: 'center', 
                borderWidth: 1,
                borderColor: on ? c.accent : c.border, 
                backgroundColor: on ? c.accent : c.card,
                flexDirection: 'row', 
                alignItems: 'center', 
                gap: 6
              }}>
              <Text 
                allowFontScaling={false} 
                style={{ 
                  color: on ? c.onAccent : c.text,  
                  fontSize: 14 }}>
                    {f}
                </Text>
              <Text 
                allowFontScaling={false} 
                style={{ 
                  color: on ? c.onAccent : c.muted, 
                  opacity: on ? 0.8 : 1,  
                  fontSize: 12.5 
                }}>
                {counts[f] ?? 0}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );

  return (
    <FlatList
      style={{ backgroundColor: c.bg }}
      contentContainerStyle={{ paddingBottom: 110 }}
      data={list}
      numColumns={2}
      keyExtractor={(a) => a.id}
      renderItem={({ item }) => (
        <GridCard 
          apod={item} 
          width={tileWidth} 
          onPress={() => open(item)} 
          right={
            <Pressable 
            onPress={() => toggleSave(item)} 
            accessibilityLabel="Remove from saved" 
            style={{ 
              width: 44, 
              height: 44, 
              alignItems: 'center', 
              justifyContent: 'center' }}>
            <Ionicons 
              name={isSaved(item.id) ? "bookmark" : "bookmark-outline"} size={22} 
              color={c.heart} />
          </Pressable>
        } />
      )}
      columnWrapperStyle={{ 
        paddingHorizontal: 20, 
        gap: 12, 
        marginBottom: 12 
      }}
      ListHeaderComponent={header}
      ListFooterComponent={loadingMore ? 
      <ActivityIndicator 
        color={c.accent} 
        style={{ 
          marginVertical: 16 
        }} /> : undefined}
      onEndReachedThreshold={0.5}
      onEndReached={loadMore}
      
    />
  );
}