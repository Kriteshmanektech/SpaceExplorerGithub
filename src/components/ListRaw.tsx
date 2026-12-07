import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Apod } from '../types';
import { useTheme } from '../context/ThemeContext';
import { weekdayDate, metaLine } from '../utils';
import Card from './Card';
import FastImage from './FastImage';

const ListRaw = ({ apod, onPress, right }: { apod: Apod; onPress: () => void; right?: React.ReactNode }) => {
    const { c } = useTheme();
    const meta = metaLine(apod);
    return (
        <Card
            style={{
                marginBottom: 12,
                padding: 10,
                borderRadius: 24,
                flexDirection: 'row',
                alignItems: 'center',
            }}>
            <Pressable
                onPress={onPress}
                style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                <FastImage apod={apod} style={{ width: 84, height: 84, borderRadius: 18 }} />
                <View style={{ flex: 1 }}>
                    <Text allowFontScaling={false} style={{ color: c.muted, fontSize: 12 }}>
                        {weekdayDate(apod.date)}
                    </Text>
                    <Text
                        allowFontScaling={false}
                        numberOfLines={2}
                        style={{ color: c.text, fontSize: 16, lineHeight: 21, fontWeight: '700', marginVertical: 2 }}>
                        {apod.title}
                    </Text>
                    {!!meta && (
                        <Text allowFontScaling={false} numberOfLines={1} style={{ color: c.accent, fontSize: 12, fontWeight: '600' }}>
                            {meta}
                        </Text>
                    )}
                </View>
            </Pressable>
            {right}
        </Card>
    );
};

export default ListRaw;
