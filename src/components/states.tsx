import React from 'react';
import { View, Text, ActivityIndicator, Pressable } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export const Loading = () => {
    const { c } = useTheme();
    return <View
        style={{
            flex: 1,
            backgroundColor: c.bg,
            alignItems: 'center',
            justifyContent: 'center'
        }}
    >
        <ActivityIndicator color={c.accent} />
    </View>;
};

export const ErrorView = ({ message, onRetry }: { message: string; onRetry: () => void }) => {
    const { c } = useTheme();
    return (
        <View
            style={{
                flex: 1,
                backgroundColor: c.bg,
                alignItems: 'center',
                justifyContent: 'center',
                padding: 32
            }}>
            <Text
                style={{
                    color: c.text,
                    fontSize: 18,
                    textAlign: 'center'
                }}
            >
                {message}
            </Text>
            <Pressable
                onPress={onRetry}
                style={{
                    marginTop: 16,
                    paddingVertical: 14,
                    paddingHorizontal: 20,
                    borderRadius: 18,
                    backgroundColor: c.accent
                }}>
                <Text
                    style={{
                        color: c.onAccent,
                        fontSize: 15
                    }}>
                    Retry
                </Text>
            </Pressable>
        </View>
    );
}