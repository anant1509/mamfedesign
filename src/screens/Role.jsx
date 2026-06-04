import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import React from 'react'

const Role = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.maincontainer}>
            <View style={styles.logocontainer}>
                <Image source={require('../../assets/images/mamfelogo.png')} style={styles.logoimg} />
                <Text style={styles.logoctxt1}>Select Your Role</Text>
                <Text style={styles.logoctxt2}>
                    Choose Your role
                </Text>
            </View>
            <View style={styles.rolecontainer}>
                <TouchableOpacity style={styles.customercontainer} onPress={()=>{navigation.navigate('Registercustomer')}}>
                    <Image source={require('../../assets/images/customer.png')} />
                    <Text style={styles.roletxt}>Customer</Text>
                    <Text style={styles.roletxt1}>Buy Premium</Text>
                    <Text style={styles.roletxt2}>products</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.vendorcontainer} onPress={()=>{navigation.navigate('Registercustomer')}}>
                    <Image source={require('../../assets/images/vendor.png')} />
                    <Text style={styles.roletxt}>Vendor</Text>
                    <Text style={styles.roletxt1}>Buy Premium</Text>
                    <Text style={styles.roletxt2}>products</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.bottomcontainer}>
                <TouchableOpacity style={styles.bottombtn} onPress={() => { navigation.navigate('Login') }} >
                    <Text style={styles.bottombtntxt}>Get Started</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default Role

const styles = StyleSheet.create({
    maincontainer: {
        flex: 1,
        backgroundColor: '#4A0105',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: 20
    },
    logocontainer: {
        marginTop: 20,
        alignItems: 'center',
    },
    logoimg: {
        height: 140,
        width: 200,
        resizeMode: 'cover',
    },
    logoctxt1: {
        color: '#E6C27ACC',
        fontSize: 24,
        fontWeight: '500',
        marginTop: 30,
        textAlign: 'ceter'
    },
    logoctxt2: {
        fontSize: 16,
        color: '#E6C27A',
        fontWeight: '300',
        textAlign: 'center',
        marginTop: 10
    },
    progressbar: {
        padding: 0.5,
        width: 150,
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
    },
    rolecontainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 30,
        // marginHorizontal: 20,
    },
    customercontainer: {
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        // paddingVertical: 15,
        // paddingTop: 20,
        // paddingHorizontal: 5,
        backgroundColor: '#784136',
        borderColor: '#FAD8A1',
        borderRadius: 8,
        paddingBottom: 18,
        height: 200
    },
    vendorcontainer: {
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 22,
        // paddingVertical: 15,
        // paddingTop: 20,
        // paddingHorizontal: 5,
        backgroundColor: '#784136',
        borderColor: '#FAD8A1',
        borderRadius: 8,
        paddingBottom: 18,
        height: 200

    },
    roletxt: {
        color: '#F9D8A2',
        fontSize: 20,
        fontWeight: '500',
        textAlign: 'center',
        marginTop: 8
    },
    roletxt1: {
        color: "#F9D8A2",
        fontSize: 14,
        fontWeight: '300',
        textAlign: 'center',
        marginTop: 8,

    },
    roletxt2: {
        color: "#F9D8A2",
        fontSize: 14,
        fontWeight: '300',
        textAlign: 'center',
        // marginHorizontal: 5,
        // marginTop:8,
    }

});
