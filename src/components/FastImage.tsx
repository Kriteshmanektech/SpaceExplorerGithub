import { Image, ImageResizeMode, ImageStyle, StyleProp, StyleSheet, View } from 'react-native'
import React from 'react'
import Ionicons from '@react-native-vector-icons/ionicons';

type Props = {
    apod: any;
    style: StyleProp<ImageStyle>;
    resizeMode?: ImageResizeMode;
};

const FastImage = ({ apod, style, resizeMode = 'cover' }: Props) => {
    if (!apod.imageUrl) {
        return (
            <View style={[style as any, styles.iconView]}>
                <Ionicons name="play-circle-outline" size={40} color={'white'} />
            </View>
        );
    }
    return <Image source={{ uri: apod.imageUrl }} style={style} resizeMode={resizeMode} />;
}

export default FastImage

const styles = StyleSheet.create({
    iconView: 
        { 
            backgroundColor: '#1C1E3A', 
            alignItems: 'center', 
            justifyContent: 'center' 
        }
})