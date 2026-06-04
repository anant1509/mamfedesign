import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { ScrollView } from 'react-native';
import { TextInput } from 'react-native';

const Registerbankdetail = () => {
    const navigation = useNavigation();

    return (
        <View style={styles.registermaincontainer} >
            <View style={styles.registerheader}>
                <TouchableOpacity onPress={() => { navigation.goBack() }}>
                    <MaterialCommunityIcons name="arrow-left" size={30} color="#FAD8A1" style={styles.backarrow} />
                </TouchableOpacity>
                <Text style={styles.headertxt}>Register</Text>
            </View>
            <View style={styles.processicons}>
                <MaterialIcons name="check-circle" size={24} color="#FAD8A166" />
                {/* <FontAwesome name="check-circle" size={24} color="#FAD8A166" /> */}
                <MaterialIcons name="check-circle" size={24} color="#FAD8A166" />
                <MaterialIcons name="check-circle" size={24} color="#fad8a1ec" />
                <FontAwesome name="circle" size={24} color="#FAD8A166" />
            </View>
            <ScrollView style={styles.maininputcontainer} showsVerticalScrollIndicator={false}>
                <Text style={styles.inputheadertxt}>Bank Details</Text>
                <View style={styles.nameinputc}>
                    <Text style={styles.fnametxt}>Business Name</Text>
                    <TextInput placeholder='Enter Bank Name' placeholderTextColor='#ffffff6a' style={styles.fnameinput} />
                </View>
                <View style={styles.nameinputc}>
                    <Text style={styles.fnametxt}>Account Holder Name</Text>
                    <TextInput placeholder='enter account holder name' placeholderTextColor='#ffffff6a' style={styles.fnameinput} />
                </View>
                <View style={styles.nameinputc}>
                    <Text style={styles.fnametxt}>Account Number</Text>
                    <TextInput placeholder='enter your account number' placeholderTextColor='#ffffff6a' style={styles.fnameinput} keyboardType='number-pad' />
                </View>
                <View style={styles.nameinputc}>
                    <Text style={styles.fnametxt}>IFSC Code</Text>
                    <TextInput placeholder='Enter IFSC code' placeholderTextColor='#ffffff6a' style={styles.fnameinput} keyboardType='number-pad' />
                </View>
                <View style={styles.nameinputc}>
                    <Text style={styles.fnametxt}>Branch Name</Text>
                    <TextInput placeholder='Enter branch' placeholderTextColor='#ffffff6a' style={styles.fnameinput} />
                </View>
                <View style={styles.nameinputc}>
                    <Text style={styles.fnametxt}>UPI ID (Optional)</Text>
                    <TextInput placeholder='Enter UPI ID' placeholderTextColor='#ffffff6a' style={styles.fnameinput} />
                </View>
                <View style={styles.bottombankcontainer}>
                    <TouchableOpacity style={styles.bankbottombtn1} onPress={() => { navigation.goBack() }}>
                        <Text style={styles.bottombanktxt1}>Back</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.bankbottombtn2} onPress={() => { navigation.navigate('Registermain') }}>
                        <Text style={styles.bottombanktxt2}>Next</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    )
}

export default Registerbankdetail

const styles = StyleSheet.create({
    registermaincontainer: {
        flex: 1,
        backgroundColor: '#4A0105',
    },
    registerheader: {
        flexDirection: 'row',
        marginTop: 20,
        paddingHorizontal: 26,
        alignItems: 'center'
    },
    headertxt: {
        fontSize: 24,
        fontWeight: '600',
        color: '#F9D8A2',
        marginLeft: 80
    },
    processicons: {
        flexDirection: 'row',
        marginTop: 30,
        marginHorizontal: 40,
        justifyContent: 'space-between'
    },
    maininputcontainer: {
        marginTop: 24,
        marginHorizontal: 18,
    },
    inputheadertxt: {
        fontSize: 18,
        fontWeight: '600',
        color: '#F9D8A2',
    },
    nameinputc: {
        marginTop: 20,
    },
    fnametxt: {
        fontSize: 14,
        fontWeight: '600',
        color: '#F9D8A2'
    },
    fnameinput: {
        borderWidth: 1,
        marginTop: 10,
        borderColor: "#FAD8A1",
        borderRadius: 10,
        paddingLeft: 10,
        color: '#ffffffdd'
    },
    citypincontainer: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    cnameinput: {
        borderWidth: 1,
        marginTop: 10,
        borderColor: "#FAD8A1",
        borderRadius: 10,
        paddingLeft: 10,
        color: '#ffffffdd',
        paddingHorizontal: 40,
    },
    pnameinput: {
        borderWidth: 1,
        marginTop: 10,
        borderColor: "#FAD8A1",
        borderRadius: 10,
        paddingLeft: 10,
        color: '#ffffffdd',
        paddingHorizontal: 30
    },
    bottombtncontainer: {
        backgroundColor: '#FAD9A3',
        marginTop: 25,
        alignItems: 'center',
        // paddingHorizontal: 20,
        borderRadius: 8,
        paddingVertical: 15,
        marginBottom: 300
    },
    bottombtntxt: {
        fontSize: 20,
        fontWeight: '600',
        color: '#1C1B1B'
    },
    bottombankcontainer: {
        flexDirection: 'row',
        marginTop: 20,
        justifyContent: 'space-between',
        marginBottom: 300
    },
    bankbottombtn1: {
        borderWidth: 1,
        paddingHorizontal: 50,
        paddingVertical: 10,
        borderRadius: 8,
        borderColor: '#FAD8A1'
    },
    bankbottombtn2: {
        borderWidth: 1,
        paddingHorizontal: 50,
        paddingVertical: 10,
        borderRadius: 8,
        backgroundColor: '#FAD9A3'
    },
    bottombanktxt1: {
        fontSize: 20,
        color: "#FFFFFF80",
        fontWeight: '600',
        textAlign: 'center'
    },
    bottombanktxt2: {
        color: '#1C1B1B',
        fontSize: 20,
        fontWeight: '600',
        textAlign: 'center'
    }

})