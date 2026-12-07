import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';

const ICONS: Record<string, React.ComponentProps<typeof Ionicons>['name']> = {
    Today: 'today-outline',
    Explore: 'compass-outline',
    Saved: 'bookmark-outline',
};

const TabBar = ({ state, navigation }: BottomTabBarProps) => {
    const insets = useSafeAreaInsets();
    return (
        <View
            style={{
                position: 'absolute',
                bottom: Math.max(insets.bottom, 16),
                left: 14,
                right: 14,
                height: 60,
                flexDirection: 'row',
                backgroundColor: 'white',
                borderWidth: 1,
                padding: 7,
                borderColor: 'rgba(0,0,0,0.1)',
                borderRadius: 26
            }}>
            {state.routes.map((route, index) => {
                const isFocused = state.index === index;

                return (
                    <Pressable
                        key={route.key}
                        onPress={() => navigation.navigate(route.name)}
                        style={{
                            flex: 1,
                            borderRadius: 26,
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 7,
                            backgroundColor: isFocused ? 'rgba(0,0,255,0.1)' : 'transparent'
                        }}>
                        <Ionicons
                            name={ICONS[route.name]}
                            size={24}
                            color={isFocused ? 'blue' : 'gray'} />
                        {isFocused ? <Text
                            allowFontScaling={false}
                            style={{
                                color: 'blue',
                                fontSize: 14
                            }}>
                            {route.name}
                        </Text>
                            :
                            null
                        }
                    </Pressable>
                );
            })}
        </View>
    )
}

export default TabBar

const styles = StyleSheet.create({})