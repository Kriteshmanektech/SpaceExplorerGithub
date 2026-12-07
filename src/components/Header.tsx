import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useTheme } from '../context/ThemeContext';

const Header = ({ small, title }: { small: string; title: string }) => {
    const { c, isDark, toggle } = useTheme();
    const insets = useSafeAreaInsets();
    return (
        <View 
            style={{ 
                paddingTop: insets.top, 
                height: insets.top + 74, 
                paddingHorizontal: 20, 
                flexDirection: 'row', 
                alignItems: 'center', 
                justifyContent: 'space-between'
             }}>
            <View>
                <Text 
                    allowFontScaling={false} 
                    style={{ 
                        color: c.muted, 
                        fontSize: 13 }}>
                            {small}
                            </Text>
                <Text 
                    allowFontScaling={false} 
                    style={{ 
                        color: c.text, 
                        fontSize: 24 }}>
                            {title}
                    </Text>
            </View>
            <Pressable 
                onPress={toggle} 
                accessibilityLabel="Switch light or dark mode"
                style={{ 
                    width: 44, 
                    height: 44, 
                    borderRadius: 22, 
                    backgroundColor: c.card, 
                    borderWidth: 1, 
                    borderColor: c.border, 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                }}>
                <Ionicons 
                    name={isDark ? 'sunny-outline' : 'moon-outline'} 
                    size={20} 
                    color={c.text} 
                />
            </Pressable>
        </View>
    );
}

export default Header;