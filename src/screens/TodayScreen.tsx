import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, View, Text, Pressable, FlatList, RefreshControl, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getApods, errorText } from '../api/nasa';
import { Apod } from '../types';
import { useTheme } from '../context/ThemeContext';
import { font } from '../theme';
import { daysAgo, dayMonth, shortDate, greeting, glanceOf } from '../utils';
import Header from '../components/Header';
import FastImage from '../components/FastImage';
import Card from '../components/Card';
import { ErrorView, Loading } from '../components/states';
import Distance from '../components/Distance';
import IconButton from '../components/IconButton';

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
  const open = (item: Apod) => nav.navigate('Details', { item });
  const title = (t: string) => <Text allowFontScaling={false} style={{ color: c.text, fontFamily: font.bold, fontSize: 18, marginTop: 26, marginBottom: 12 }}>{t}</Text>;

  return (
    <ScrollView
      style={{ backgroundColor: c.bg }} 
      contentContainerStyle={{ paddingBottom: 110 }}
      refreshControl={
        <RefreshControl 
          refreshing={refreshing} 
          onRefresh={() => { setRefreshing(true); load(); }} />
        }
      >
      <Header small={greeting()} title="Today’s sky" />

      <View 
        style={{ paddingHorizontal: 0, paddingTop: 8 }}>
        <Pressable 
          onPress={() => open(today)} 
          style={{ 
            height: 446, 
            borderTopLeftRadius: 34, 
            borderTopRightRadius: 34, 
            overflow: 'hidden' }}>
          <FastImage 
            apod={today} 
            style={{ 
              position: 'absolute', 
              width: '100%', 
              height: '100%' }} 
          />
          <View 
            style={{
              position: 'absolute', 
              left: 12, 
              right: 12, 
              bottom: 12, 
              padding: 18, 
              borderRadius: 26,
              backgroundColor: 'rgba(5,6,20,0.55)', 
              borderWidth: 1, 
              borderColor: 'rgba(255,255,255,0.38)'
          }}>
            <View 
              style={{ 
                alignSelf: 'flex-start', 
                paddingVertical: 6, 
                paddingHorizontal: 12, 
                borderRadius: 999, 
                backgroundColor: 'rgba(255,255,255,0.2)' 
              }}>
              <Text 
                allowFontScaling={false} 
                style={{ 
                  color: '#FFF', 
                  fontFamily: font.semi, 
                  fontSize: 12 
                }}>
                  Picture of the day · {dayMonth(today.date)}
                </Text>
            </View>
            <Text 
              allowFontScaling={false} 
              style={{ 
                color: '#FFF', 
                fontFamily: font.display, 
                fontSize: 32, 
                lineHeight: 33, 
                marginVertical: 10 
                }}>
                  {today.title}
              </Text>
            <Text 
            allowFontScaling={false} 
            numberOfLines={2} 
            style={{ 
              color: 'rgba(255,255,255,0.88)', 
              fontFamily: font.body, 
              fontSize: 14 
              }}>{today.explanation}
            </Text>
          </View>
        </Pressable>

        <View 
          style={{ paddingHorizontal: 10 }}>
          {glanceOf(today).length > 0 && (<>{title('At a glance')}<Distance apod={today} /></>)}

          {/* {title('The story')} */}
          <View style={{ padding: 8, marginTop: 15 }}>
            <Text 
              allowFontScaling={false} 
              numberOfLines={4} 
              style={{ 
                color: c.text, 
                fontFamily: font.serif, 
                fontSize: 16.5, 
                lineHeight: 26 }}
                >{today.explanation}
              </Text>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 6, }}>
            <TouchableOpacity onPress={() => open(today)} style={{ backgroundColor: c.heart, alignItems: 'center', justifyContent: 'center', marginLeft: 10, borderRadius: 10, flex: 1 }}  >
              <Text allowFontScaling={false} style={{ color: c.onAccent, fontFamily: font.body, fontSize: 13, textAlign: 'center' }}>{`Read The full story ->`}</Text>
            </TouchableOpacity>

            <View style={{}}><IconButton apod={today} ActiveIconName="bookmark" InactiveIconName="bookmark-outline" /></View>


          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            {title('This week')}
            <TouchableOpacity onPress={() => nav.navigate('Explore')} style={{ alignItems: 'flex-end', gap: 6, paddingVertical: 4 }}  >
              <Text allowFontScaling={false} style={{ color: c.heart, fontFamily: font.body, fontSize: 13 }}>See all</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <FlatList horizontal data={week} keyExtractor={(i) => i.id} showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 10, gap: 12 }}
        renderItem={({ item }) => (
          <Pressable onPress={() => open(item)}>
            <Card style={{ width: 160, padding: 8 }}>
              <FastImage apod={item} style={{ width: 144, height: 150, borderRadius: 16 }} />
              <Text allowFontScaling={false} style={{ color: c.muted, fontFamily: font.body, fontSize: 12, marginTop: 8 }}>{shortDate(item.date)}</Text>
              <Text allowFontScaling={false} numberOfLines={2} style={{ color: c.text, fontFamily: font.bold, fontSize: 14 }}>{item.title}</Text>
            </Card>
          </Pressable>
        )}
      />
    </ScrollView>
  );
}