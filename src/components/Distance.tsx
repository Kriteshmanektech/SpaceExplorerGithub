import React from 'react';
import { View, Text } from 'react-native';
import { Apod } from '../types';
import { useTheme } from '../context/ThemeContext';
import { glanceOf } from '../utils';
import Card from './Card';

// "At a glance" facts row: Subject / Distance / Captured by
const Distance = ({ apod }: { apod: Apod }) => {
    const { c } = useTheme();
    return (
        <View style={{ flexDirection: 'row', gap: 10 }}>
            {glanceOf(apod).map((f) => (
                <Card
                    key={f.label}
                    style={{ flex: 1, paddingVertical: 12, paddingHorizontal: 12, borderRadius: 18 }}>
                    <Text allowFontScaling={false} style={{ color: c.muted, fontSize: 12 }}>
                        {f.label}
                    </Text>
                    <Text
                        allowFontScaling={false}
                        numberOfLines={1}
                        style={{ color: c.text, fontSize: 15, fontWeight: '700', marginTop: 3 }}>
                        {f.value}
                    </Text>
                </Card>
            ))}
        </View>
    );
};

export default Distance;
