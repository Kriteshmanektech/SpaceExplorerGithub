import { Image, ImageStyle, StyleProp, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Ionicons from '@react-native-vector-icons/ionicons';

const FastImage = ({apod, style}: {apod: any; style: StyleProp<ImageStyle>}) => {
    if (!apod.imageUrl) {
        return (
            <View style={[style as any, { backgroundColor: '#1C1E3A', alignItems: 'center', justifyContent: 'center' }]}>
                <Ionicons name="play-circle-outline" size={40} color={'white'} />
            </View>
        );
    }
    return <Image source={{ uri: apod.imageUrl }} style={style} resizeMode="cover" />;
}

export default FastImage

const styles = StyleSheet.create({})