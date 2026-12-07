import React from 'react';
import { Pressable } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useTheme } from '../context/ThemeContext';
import { useSaved } from '../context/SavedContext';

const IconButton = ({ apod, ActiveIconName, InactiveIconName }: { apod: any; ActiveIconName: any; InactiveIconName: any }) => {
    const { c } = useTheme();
    const { isSaved, toggleSave } = useSaved();
    const saved = isSaved(apod.id);

    return (
        <Pressable
            onPress={() => toggleSave(apod)}
            style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: 'rgba(10,10,30,0.45)',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            <Ionicons
                name={saved ? ActiveIconName : InactiveIconName}
                size={22}
                color={saved ? c.heart : '#FFFFFF'}
            />
        </Pressable>
    );
}

export default IconButton;