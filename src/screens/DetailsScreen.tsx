import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Platform, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useSaved } from '../context/SavedContext';
import { useTheme } from '../context/ThemeContext';
import { longDate } from '../utils';
import FastImage from '../components/FastImage';
import Distance from '../components/Distance';

const SERIF = Platform.select({ ios: 'Georgia', default: 'serif' });

const glassButton = ({ pressed }: { pressed: boolean }) => ({
  width: 40,
  height: 40,
  borderRadius: 20,
  backgroundColor: 'rgba(10,10,30,0.55)',
  borderWidth: 1,
  borderColor: 'rgba(255,255,255,0.25)',
  alignItems: 'center' as const,
  justifyContent: 'center' as const,
  opacity: pressed ? 0.6 : 1,
});

export default function DetailsScreen({ route, navigation }: any) {
  const a = route.params.item;
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const { isSaved, toggleSave } = useSaved();
  const saved = isSaved(a.id);

  const [openFullScreen, setOpenFullScreen] = React.useState(false);

  const close = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('Tabs');
  };

  return (
    <View style={{ flex: 1, paddingTop: insets.top + 12 }}>
      {/* Dimmed backdrop: tap it to close the sheet */}
      <Pressable
        onPress={close}
        accessibilityLabel="Close"
        style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(5,6,20,0.6)' }]}
      />

      <View
        style={{
          flex: 1,
          borderTopLeftRadius: 34,
          borderTopRightRadius: 34,
          overflow: 'hidden',
          backgroundColor: c.sheet,
        }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
          <Pressable onPress={() => setOpenFullScreen(true)} accessibilityLabel="View full screen">
            <FastImage apod={a} style={{ width: '100%', height: 321 }} />
          </Pressable>

          <View style={{ padding: 20 }}>
            {/* Date pill */}
            <View
              style={{
                alignSelf: 'flex-start',
                paddingVertical: 6,
                paddingHorizontal: 12,
                borderRadius: 999,
                backgroundColor: c.card,
                borderWidth: 1,
                borderColor: c.border,
              }}>
              <Text allowFontScaling={false} style={{ color: c.text, fontSize: 12, fontWeight: '600' }}>
                {longDate(a.date)}
              </Text>
            </View>

            {/* Title */}
            <Text
              allowFontScaling={false}
              style={{
                color: c.text,
                fontSize: 28,
                lineHeight: 33,
                fontWeight: '800',
                letterSpacing: -0.5,
                marginTop: 12,
                marginBottom: 14,
              }}>
              {a.title}
            </Text>

            {/* At a glance */}
            <Distance apod={a} />

            {/* Story */}
            <Text
              allowFontScaling={false}
              style={{
                color: c.text,
                fontFamily: SERIF,
                fontSize: 16.5,
                lineHeight: 27,
                marginTop: 18,
              }}>
              {a.explanation}
            </Text>

            {/* Actions */}
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 22 }}>
              <Pressable
                onPress={() => toggleSave(a)}
                accessibilityLabel={saved ? 'Remove from saved' : 'Save'}
                style={({ pressed }) => ({
                  flex: 1,
                  height: 52,
                  borderRadius: 18,
                  backgroundColor: c.accent,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  opacity: pressed ? 0.85 : 1,
                })}>
                <Ionicons name={saved ? 'heart' : 'heart-outline'} size={20} color={c.onAccent} />
                <Text allowFontScaling={false} style={{ color: c.onAccent, fontSize: 15, fontWeight: '700' }}>
                  {saved ? 'Saved' : 'Save'}
                </Text>
              </Pressable>

              <Pressable
                onPress={close}
                hitSlop={6}
                accessibilityRole="button"
                accessibilityLabel="Close"
                style={({ pressed }) => ({
                  flex: 1,
                  height: 52,
                  borderRadius: 18,
                  backgroundColor: c.card,
                  borderWidth: 1,
                  borderColor: c.border,
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: pressed ? 0.7 : 1,
                })}>
                <Text allowFontScaling={false} style={{ color: c.text, fontSize: 15, fontWeight: '700' }}>
                  Close
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>

        {/* Full-screen button over the image */}
        <Pressable
          onPress={() => setOpenFullScreen(true)}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="View full screen"
          style={(s) => [glassButton(s), { position: 'absolute', top: 16, right: 16 }]}>
          <Ionicons name="expand-outline" size={20} color="#FFFFFF" />
        </Pressable>

      </View>

      {/* Full-screen image viewer */}
      <Modal
        visible={openFullScreen}
        animationType="fade"
        transparent={false}
        statusBarTranslucent
        onRequestClose={() => setOpenFullScreen(false)}>
        <View style={{ flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' }}>
          <FastImage apod={a} resizeMode="contain" style={{ width: '100%', height: '100%' }} />
          <Pressable
            onPress={() => setOpenFullScreen(false)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Close full screen"
            style={(s) => [glassButton(s), { position: 'absolute', top: insets.top + 12, right: 16 }]}>
            <Ionicons name="close" size={22} color="#FFFFFF" />
          </Pressable>
        </View>
      </Modal>
    </View>
  );
}
