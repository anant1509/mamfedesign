import { StyleSheet, Text, View, Image, TouchableOpacity, TextInput } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react'

const Login = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.maincontainer}>
            <View style={styles.logocontainer}>
                <Image source={require('../../assets/images/mamfelogo.png')} style={styles.logoimg} />
                <Text style={styles.logintxt}>Login</Text>
            </View>
            <View style={styles.emailcontainer}>
                <MaterialIcons name='email' color='#D4AE83' size={24} />
                <TextInput placeholder='Email' placeholderTextColor='#D4AE83' style={styles.input} />
            </View>
            <View style={styles.passwordcontainer}>
                <MaterialIcons name='lock' color='#D4AE83' size={24} />
                <TextInput placeholder='Password' placeholderTextColor='#D4AE83' style={styles.input} />
            </View>
            <TouchableOpacity>
                <Text style={styles.fpasswordtxt}>Forgot Password?</Text>
            </TouchableOpacity>
            <View style={styles.btncontainer}>
                <TouchableOpacity style={styles.lbtncontainer} onPress={() => { navigation.navigate('Tabbarnavigation') }}>
                    <Text style={styles.lbtntxt}>Login</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.rbtncontainer} onPress={() => { navigation.navigate('Registercustomer') }}>
                    <Text style={styles.rbtntxt}>Register</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default Login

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
        fontWeight: '500',
        marginTop: 30,
        textAlign: 'ceter'
    },
    emailcontainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        padding: 8,
        borderColor: '#FAD8A1',
        marginHorizontal: 23,
        marginVertical: 15,
        borderRadius: 8,
        gap: 10
    },
    input: {
        color: '#F9D8A2',
        fontSize: 18,
        fontWeight: '300',
        width: 300
    },
    passwordcontainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        padding: 8,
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

    }


})