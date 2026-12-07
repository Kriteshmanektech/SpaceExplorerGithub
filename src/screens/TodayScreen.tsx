import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, View, Text, Pressable, FlatList, RefreshControl, TouchableOpacity, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getApods, errorText } from '../api/nasa';
import { Apod } from '../types';
import { useTheme } from '../context/ThemeContext';
import { daysAgo, dayMonth, shortDate, greeting, glanceOf } from '../utils';
import Header from '../components/Header';
import FastImage from '../components/FastImage';
import Card from '../components/Card';
import { ErrorView, Loading } from '../components/states';
import IconButton from '../components/IconButton';
import Distance from '../components/Distance';

const SERIF = Platform.select({ ios: 'Georgia', default: 'serif' });
const GLASS_DARK = 'rgba(10,10,30,0.45)';
const GLASS_BORDER = 'rgba(255,255,255,0.35)';

export default function TodayScreen() {
  const nav = useNavigation<any>();
  const { c } = useTheme();
  const [items, setItems] = useState<Apod[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      setItems(await getApods(daysAgo(6)));
    } catch (e) {
      setError(errorText(e));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (loading) return <Loading />;
  if (error || !items.length) return <ErrorView message={error ?? 'No pictures found.'} onRetry={() => { setLoading(true); load(); }} />;

  const today = items[0];
  const week = items.slice(1);
  const glance = glanceOf(today);
  const open = (item: Apod) => nav.navigate('Details', { item });

  const SectionTitle = ({ children }: { children: string }) => (
    <Text
      allowFontScaling={false}
      style={{ color: c.text, fontSize: 17, fontWeight: '700' }}>
      {children}
    </Text>
  );

  return (
    <ScrollView
      style={{ backgroundColor: c.bg }}
      contentContainerStyle={{ paddingBottom: 120 }}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => { setRefreshing(true); load(); }} />
      }
    >
      <Header small={greeting()} title="Today’s sky" />

      {/* Hero */}
      <View style={{ paddingHorizontal: 16, paddingTop: 4 }}>
        <Pressable
          onPress={() => open(today)}
          style={{
            height: 446,
            borderRadius: 32,
            overflow: 'hidden',
            backgroundColor: '#0B0C1E',
          }}>
          <FastImage
            apod={today}
            style={{ position: 'absolute', width: '100%', height: '100%' }}
          />

          <View style={{ position: 'absolute', top: 14, right: 14 }}>
            <IconButton
              apod={today}
              ActiveIconName="heart"
              InactiveIconName="heart-outline"
            />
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
              <Text
                allowFontScaling={false}
                style={{ color: '#FFF', fontSize: 12, fontWeight: '600' }}>
                Picture of the day · {dayMonth(today.date)}
              </Text>
            </View>
            <Text
              allowFontScaling={false}
              numberOfLines={3}
              style={{
                color: '#FFF',
                fontSize: 30,
                lineHeight: 34,
                fontWeight: '800',
                letterSpacing: -0.5,
                marginTop: 12,
                marginBottom: 8,
              }}>
              {today.title}
            </Text>
            <Text
              allowFontScaling={false}
              numberOfLines={2}
              style={{ color: 'rgba(255,255,255,0.88)', fontSize: 14, lineHeight: 20 }}>
              {today.explanation}
            </Text>
          </View>
        </Pressable>
      </View>

      <View style={{ paddingHorizontal: 16 }}>
        {/* At a glance */}
        {glance.length > 0 && (
          <View style={{ marginTop: 26 }}>
            <SectionTitle>At a glance</SectionTitle>
            <View style={{ marginTop: 12 }}>
              <Distance apod={today} />
            </View>
          </View>
        )}

        {/* The story */}
        <View style={{ marginTop: 26 }}>
          <SectionTitle>The story</SectionTitle>
          <Pressable onPress={() => open(today)} style={{ marginTop: 12 }}>
            <Card style={{ padding: 20, borderRadius: 24 }}>
              <Text
                allowFontScaling={false}
                numberOfLines={6}
                style={{
                  color: c.text,
                  fontFamily: SERIF,
                  fontSize: 16.5,
                  lineHeight: 27,
                }}>
                {today.explanation}
              </Text>
            </Card>
          </Pressable>
        </View>

        {/* This week header */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 28,
            marginBottom: 12,
          }}>
          <SectionTitle>This week</SectionTitle>
          <TouchableOpacity onPress={() => nav.navigate('Explore')} hitSlop={10}>
            <Text
              allowFontScaling={false}
              style={{ color: c.muted, fontSize: 13, fontWeight: '600' }}>
              See all →
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        horizontal
        data={week}
        keyExtractor={(i) => i.id}
        showsHorizontalScrollIndicator={false}
        snapToInterval={232}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => open(item)}
            style={{
              width: 220,
              height: 290,
              borderRadius: 26,
              overflow: 'hidden',
              backgroundColor: '#0B0C1E',
            }}>
            <FastImage
              apod={item}
              style={{ position: 'absolute', width: '100%', height: '100%' }}
            />
            <View
              style={{
                position: 'absolute',
                left: 8,
                right: 8,
                bottom: 8,
                paddingVertical: 10,
                paddingHorizontal: 12,
                borderRadius: 18,
                backgroundColor: GLASS_DARK,
                borderWidth: 1,
                borderColor: GLASS_BORDER,
              }}>
              <Text
                allowFontScaling={false}
                style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12 }}>
                {shortDate(item.date)}
              </Text>
              <Text
                allowFontScaling={false}
                numberOfLines={2}
                style={{ color: '#FFF', fontSize: 14, fontWeight: '700', marginTop: 2 }}>
                {item.title}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </ScrollView>
  );
}
