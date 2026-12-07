import { Pressable, Text, View } from 'react-native';
import React from 'react';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useTheme } from '../context/ThemeContext';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

// [inactive, active] icon per tab
const ICONS: Record<string, [IconName, IconName]> = {
    Today: ['star-outline', 'star'],
    Explore: ['compass-outline', 'compass'],
    Saved: ['heart-outline', 'heart'],
};

const TabBar = ({ state, navigation }: BottomTabBarProps) => {
    const insets = useSafeAreaInsets();
    const { c, isDark } = useTheme();

    return (
        <View
            style={{
                position: 'absolute',
                bottom: Math.max(insets.bottom, 16),
                left: 16,
                right: 16,
                height: 62,
                flexDirection: 'row',
                alignItems: 'center',
                padding: 6,
                gap: 6,
                borderRadius: 999,
                backgroundColor: c.bar,
                borderWidth: 1,
                borderColor: c.border,
                shadowColor: '#0B0C1E',
                shadowOpacity: isDark ? 0.5 : 0.12,
                shadowRadius: 18,
                shadowOffset: { width: 0, height: 8 },
                elevation: 8,
            }}>
            {state.routes.map((route, index) => {
                const focused = state.index === index;
                const [off, on] = ICONS[route.name] ?? ['ellipse-outline', 'ellipse'];

                const onPress = () => {
                    const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                    if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
                };

                return (
                    <Pressable
                        key={route.key}
                        onPress={onPress}
                        accessibilityRole="tab"
                        accessibilityState={{ selected: focused }}
                        accessibilityLabel={route.name}
                        style={({ pressed }) => ({
                            flex: focused ? 1.6 : 1,
                            height: '100%',
                            borderRadius: 999,
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 7,
                            backgroundColor: focused ? c.accent : 'transparent',
                            opacity: pressed ? 0.7 : 1,
                        })}>
                        <Ionicons
                            name={focused ? on : off}
                            size={20}
                            color={focused ? c.onAccent : c.text} />
                        {focused && (
                            <Text
                                allowFontScaling={false}
                                style={{ color: c.onAccent, fontSize: 14, fontWeight: '700' }}>
                                {route.name}
                            </Text>
                        )}
                    </Pressable>
                );
            })}
        </View>
    );
};

export default TabBar;
