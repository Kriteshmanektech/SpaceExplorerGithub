import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Apod } from '../types';
import { useTheme } from '../context/ThemeContext';
import { shortDate, metaLine } from '../utils';
import Card from './Card';
import FastImage from './FastImage';

const GridCard = ({ apod, onPress, width, right }: { apod: Apod; onPress: () => void; width: number; right?: React.ReactNode }) => {
    const { c } = useTheme();
    const imageSize = width - 16; // card padding 8 on each side
    return (
        <View
            style={{
                width,
                padding: 8,
                borderRadius: 2
            }}>
            <Pressable
                onPress={onPress}>
                <FastImage
                    apod={apod}
                    style={{
                        width: imageSize,
                        height: width + 50,
                        borderRadius: 16
                    }} />
                <View
                    style={{
                        paddingHorizontal: 4,
                        paddingTop: 8,
                        paddingBottom: 4
                    }}>
                    <Text
                        allowFontScaling={false}
                        style={{
                            color: c.muted,
                            fontSize: 11.5
                        }}>
                        {shortDate(apod.date)}
                        <View
                            style={{
                                height: 3,
                                width: 3,
                                borderRadius: 3,
                                backgroundColor: c.muted
                            }} />
                        {metaLine(apod)}
                    </Text>
                    <Text
                        allowFontScaling={false}
                        numberOfLines={2}
                        style={{
                            color: c.text,
                            fontSize: 14.5,
                            minHeight: 36
                        }}>
                        {apod.title}
                    </Text>
                </View>
            </Pressable>

            <View
                style={{
                    position: 'absolute',
                    backgroundColor: c.onAccent,
                    borderRadius: 22, top: 15, right: 15, width: 34, height: 34, alignItems: 'center', justifyContent: 'center'
                }}>
                {right}
            </View>
        </View>
    );
}

export default GridCard;
