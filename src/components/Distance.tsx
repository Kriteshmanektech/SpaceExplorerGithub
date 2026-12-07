import React from 'react';
import { View, Text } from 'react-native';
import { Apod } from '../types';
import { useTheme } from '../context/ThemeContext';
import { glanceOf } from '../utils';
import Card from './Card';

const Distance = ({ apod }: { apod: Apod }) => {
    const { c } = useTheme();
    return (
        <View 
            style={{ flexDirection: 'row', gap: 10 }}>
            {glanceOf(apod).map((f) => (
                <Card 
                    key={f.label} 
                    style={{ 
                        flex: 1, 
                        paddingVertical: 14, 
                        paddingHorizontal: 12 }}>
                    <Text 
                        allowFontScaling={false} 
                        style={{ 
                            color: c.muted, 
                            fontSize: 12 }}>
                                {f.label}
                        </Text>
                    <Text 
                        allowFontScaling={false} 
                        style={{ 
                            color: c.text, 
                            fontSize: 15, 
                            marginTop: 2 }}>
                                {f.value}
                        </Text>
                </Card>
            ))}
        </View>
    );
}

export default Distance;