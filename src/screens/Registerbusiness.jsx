import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { ScrollView } from 'react-native';
import { TextInput } from 'react-native';

const Registerbusiness = () => {
    const navigation = useNavigation();

    return (
        <View style={styles.registermaincontainer} showsHorizontalScrollIndicator={false}>
            <View style={styles.registerheader}>
                <TouchableOpacity onPress={() => { navigation.goBack() }}>
                    <MaterialCommunityIcons name="arrow-left" size={30} color="#FAD8A1" style={styles.backarrow} />
                </TouchableOpacity>
                <Text style={styles.headertxt}>Register</Text>
            </View>
            <View style={styles.processicons}>
                <MaterialIcons name="check-circle" size={24} color="#FAD8A166" />

                <MaterialIcons name="check-circle" size={24} color="#fad8a1ec" />

                {/* <View style={{
                    padding:0,
                    borderWidth: 1,
                    backgroundColor: '#D7D7D766',
                    width: 200
                }}></View> */}
                <FontAwesome name="circle" size={24} color="#FAD8A166" />
                <FontAwesome name="circle" size={24} color="#FAD8A166" />
            </View>
            <ScrollView style={styles.maininputcontainer} showsVerticalScrollIndicator={false}>
                <Text style={styles.inputheadertxt}>Business Details</Text>
                <View style={styles.nameinputc}>
                    <Text style={styles.fnametxt}>Business Name</Text>
                    <TextInput placeholder='Enter Business Name' placeholderTextColor='#ffffff6a' style={styles.fnameinput} />
                </View>
                <View style={styles.nameinputc}>
                    <Text style={styles.fnametxt}>Business Type</Text>
                    <TextInput placeholder='Select business type' placeholderTextColor='#ffffff6a' style={styles.fnameinput} keyboardType='phone-pad' maxLength={10} />
                </View>
                <View style={styles.nameinputc}>
                    <Text style={styles.fnametxt}>Buisness Address</Text>
                    <TextInput placeholder='Enter Business address' placeholderTextColor='#ffffff6a' style={styles.fnameinput} keyboardType='email-address' />
                </View>
                <View style={styles.citypincontainer}>
                    <View style={styles.nameinputc}>
                        <Text style={styles.fnametxt}>City</Text>
                        <TextInput placeholder='Enter city' placeholderTextColor='#ffffff6a' style={styles.cnameinput} />
                    </View>
                    <View style={styles.nameinputc}>
                        <Text style={styles.fnametxt}>Pincode</Text>
                        <TextInput placeholder='Enter pincode' placeholderTextColor='#ffffff6a' style={styles.pnameinput} keyboardType='numeric' />
                    </View>
                </View>
                <View style={styles.nameinputc}>
                    <Text style={styles.fnametxt}>Address</Text>
                    <TextInput placeholder='Enter complete address' placeholderTextColor='#ffffff6a' style={styles.fnameinput} numberOfLines={3} />
                </View>
                <TouchableOpacity style={styles.bottombtncontainer} onPress={() => { navigation.navigate('Registerbankdetail') }}>
                    <Text style={styles.bottombtntxt}>Continue</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    )
}

export default Registerbusiness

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
    }

})