import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image, TextInput, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const Registermain = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.maincontainer}>

            <View style={styles.logocontainer}>
                <Image source={require('../../assets/images/mamfelogo.png')} style={styles.logoimg} />
                <Text style={styles.logintxt}>Register</Text>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>

                <View style={styles.passwordcontainer}>
                    <MaterialIcons name='person' color='#D4AE83' size={24} />
                    <TextInput placeholder='Enter Full Name' placeholderTextColor='#D4AE83' style={styles.input} />
                </View>
                <View style={styles.passwordcontainer}>
                    <MaterialIcons name='email' color='#D4AE83' size={24} />
                    <TextInput placeholder='Email' placeholderTextColor='#D4AE83' style={styles.input} />
                </View>
                <View style={styles.passwordcontainer}>
                    <MaterialIcons name='lock' color='#D4AE83' size={24} />
                    <TextInput placeholder='Password' placeholderTextColor='#D4AE83' style={styles.input} />
                </View>
                <View style={styles.passwordcontainer}>
                    <MaterialIcons name='lock' color='#D4AE83' size={24} />
                    <TextInput placeholder='Conform Password' placeholderTextColor='#D4AE83' style={styles.input} />
                </View>
                <View style={styles.tccontainer}>
                    <View style={styles.tcbox}></View>
                    <Text style={styles.tctxt}>I agree to the Terms & Conditions</Text>
                </View>
                <TouchableOpacity style={styles.registerbtn} onPress={() => { navigation.navigate('Login') }}>
                    <Text style={styles.registerbtntxt}>Register</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    )
}

export default Registermain

const styles = StyleSheet.create({
    maincontainer: {
        flex: 1,
        backgroundColor: '#4A0105',
        // justifyContent: 'space-between',
        // alignItems: 'center',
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
    logintxt: {
        color: '#F9D8A2',
        fontSize: 24,
        fontWeight: '600',
        marginTop: 20,
        textAlign: 'ceter'
    },
    input: {
        color: '#F9D8A2',
        fontSize: 18,
        fontWeight: '300',
        width: 300,

    },
    passwordcontainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        padding: 8,
        paddingLeft: 15,
        borderColor: '#FAD8A1',
        marginHorizontal: 23,
        marginBottom: 10,
        borderRadius: 8,
        gap: 10,

    },
    fpasswordtxt: {
        color: '#F9D8A2',
        textAlign: 'right',
        marginRight: 24,
        fontSize: 16,
        fontWeight: '300'
    },
    btncontainer: {
        marginHorizontal: 23,
    },
    lbtncontainer: {
        borderWidth: 1,
        marginTop: 60,
        backgroundColor: '#5E1E22',
        alignItems: 'center',
        paddingVertical: 12,
        borderColor: '#fad8a1',
        borderRadius: 8,
        paddingHorizontal: 10
    },
    lbtntxt: {
        color: '#FAD8A199',
        fontSize: 20,
        fontWeight: 600
    },
    rbtncontainer: {
        borderWidth: 1,
        marginTop: 20,
        backgroundColor: '#5E1E22',
        alignItems: 'center',
        paddingVertical: 12,
        borderColor: '#fad8a1',
        borderRadius: 8,
        paddingHorizontal: 10
    },
    rbtntxt: {
        color: '#FAD8A199',
        fontSize: 20,
        fontWeight: 600
    },
    tccontainer: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 15,
        marginHorizontal: 30,
        alignItems: 'center'
    },
    tcbox: {
        height: 20,
        width: 20,
        borderWidth: 1,
        color: '#A15C49',
        borderRadius: 5,
    },
    tctxt: {
        color: '#F5D89B',
        fontSize: 14,
        fontWeight: '500'
    },
    registerbtn: {
        backgroundColor: '#FAD9A3',
        marginHorizontal: '25',
        alignItems: 'center',
        paddingVertical: 12,
        borderRadius: 8,
        marginTop: 30,
        marginBottom: 290
    },
    registerbtntxt: {
        color: '#4E3724',
        fontSize: 20,
        fontWeight: '500'
    }


})