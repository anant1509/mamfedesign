import { StyleSheet, Text, View } from 'react-native'
import { Image, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import React from 'react'

const Main = () => {
    const navigation = useNavigation()
    return (
        <View style={styles.maincontainer}>
            <View style={styles.logocontainer}>
                <Image source={require('../../assets/images/mamfelogo.png')} style={styles.logoimg} />
                <Text style={styles.logoctxt1}>WELCOME TO NAME</Text>
                <Text style={styles.logoctxt2}>
                    CHOOSE YOUR ACCOUNT TYPE TO CONTINUE
                </Text>
            </View>

            <Image source={require("../../assets/images/Minimal Progress Bar.png")} />

            <View style={styles.bottomcontainer}>
                <TouchableOpacity style={styles.bottombtn} onPress={() => { navigation.navigate('Role') }}>
                    <Text style={styles.bottombtntxt}>Get Started</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default Main

const styles = StyleSheet.create({
    maincontainer: {
        flex: 1,
        backgroundColor: '#4A0105',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: 20
    },
    logocontainer: {
        margin: 20,
        padding: 20,
        alignItems: 'center',
    },
    logoimg: {
        height: 140,
        width: 200,
        resizeMode: 'cover',
    },
    logoctxt1: {
        color: '#E6C27ACC',
        fontSize: 23,
        fontWeight: '500',
        marginTop: 30,
        textAlign: 'ceter'
    },
    logoctxt2: {
        fontSize: 18,
        color: '#E6C27A',
        fontWeight: '300',
        textAlign: 'center',
        marginTop: 30
    },
    progressbar: {
        padding: 0.5,
        width: 200,
        backgroundColor: '#E6C27A',
        borderWidth: 1,
    },
    bottomcontainer: {
        marginVertical: 20,
        marginHorizontal: 20,
        marginBottom: 80
    },
    bottombtn: {
        borderWidth: 1,
        backgroundColor: '#FAD9A3',
        textAlign: 'center',
        paddingHorizontal: 90,
        paddingVertical: 15,
        borderRadius: 8
    },
    bottombtntxt: {
        color: '#1C1B1B',
        fontSize: 20,
        fontWeight: '600',
        textAlign: 'center'
    }

});