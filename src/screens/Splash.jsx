import { StyleSheet, View, Image } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import React, { useEffect } from 'react'

const Splash = () => {
    const navigation = useNavigation()

    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.replace('Main')
        }, 1000)

        return () => clearTimeout(timer)
    }, [navigation])

    return (
        <View style={styles.container}>
            <Image source={require('../../assets/images/Premium Splash Screen Redesign.png')} style={styles.logo}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logo: {
        width: "100%",
        height: "100%",
        resizeMode: 'cover',
    },
})

export default Splash
