import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Apod } from '../types';
import { useTheme } from '../context/ThemeContext';
import { shortDate, metaLine } from '../utils';
import Card from './Card';
import FastImage from './FastImage';


const ListRaw = ({ apod, onPress, right }: { apod: Apod; onPress: () => void; right?: React.ReactNode }) => {
    const { c } = useTheme();
    return (
        <Card
            style={{
                height: 104,
                padding: 10,
                borderRadius: 26,
                marginBottom: 12,
                flexDirection: 'row',
                alignItems: 'center'
            }}>
            <Pressable
                onPress={onPress}
                style={{
                    flex: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 14
                }}>
                <FastImage
                    apod={apod}
                    style={{
                        width: 84,
                        height: 84,
                        borderRadius: 18
                    }} />
                <View style={{ flex: 1 }}>
                    <Text
                        allowFontScaling={false}
                        style={{
                            color: c.muted,
                            fontSize: 12
                        }}>
                        {shortDate(apod.date)}
                    </Text>
                    <Text
                        allowFontScaling={false}
                        numberOfLines={2}
                        style={{
                            color: c.text,
                            fontSize: 16.5
                        }}
                    >
                        {apod.title}
                    </Text>
                    <Text
                        allowFontScaling={false}
                        style={{
                            color: c.accent,
                            fontSize: 12
                        }}
                    >
                        {metaLine(apod)}
                    </Text>
                </View>
            </Pressable>
            {right}
        </Card>
    );
}

export default ListRaw;