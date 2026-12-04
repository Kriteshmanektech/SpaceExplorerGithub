import React from 'react';
import { View, ViewProps } from 'react-native';
import { useTheme } from '../context/ThemeContext';

// Follows light/dark theme so text using c.text / c.muted stays readable.
const Card = ({ style, ...rest }: ViewProps) => {
    const { c } = useTheme();
    return <View {...rest} style={[{ backgroundColor: c.card, borderWidth: 1, borderColor: c.border, borderRadius: 22 }, style]} />;
}

export default Card
