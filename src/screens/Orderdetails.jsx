import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ScrollView, Image } from 'react-native'
import { TouchableOpacity } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const Orderdetails = () => {
    const navigation = useNavigation();
    return (
        <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.headercontainer}>
                <TouchableOpacity onPress={() => { navigation.goBack() }}>
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerlogotxt}>MAMFE</Text>
                <View style={styles.headeritems}>
                    <MaterialIcons name="notifications-none" size={24} color="#fff" />
                    <Image source={require('../../assets/images/userimg.jpg')} style={styles.imguser} />
                </View>
            </View>
            <View style={styles.orderidcontainer}>
                <Text style={styles.orderidno}>ORDER ID: #MRT-88240</Text>
                <Text style={styles.orderidnumber}>₦45,000</Text>
                <View style={styles.orderidscontainer}>
                    <Text style={styles.orderintra}>IN TRANSIT</Text>
                    <Text style={styles.orderdate}>Exp. May 24</Text>
                </View>
            </View>
            <View style={styles.ordertimelinecontainer}>
                <View style={styles.ordertimelineheader}>
                    <MaterialCommunityIcons name="trending-up" size={23} color="#410007" />
                    <Text style={styles.ordertimelinetxt}>Order Timeline</Text>
                </View>
                <View style={styles.ordertimeinescontainer}>
                    <FontAwesome name="circle" size={10} color="#410007" />
                    <View>
                        <Text style={styles.orderstaustxt}>Order Placed</Text>
                        <Text style={styles.orderstausdate}>May 18, 2024 • 10:30 AM</Text>
                    </View>
                </View>
                <View style={styles.ordertimeinescontainer}>
                    <FontAwesome name="circle" size={10} color="#410007" />
                    <View>
                        <Text style={styles.orderstaustxt}>Processing</Text>
                        <Text style={styles.orderstausdate}>May 19, 2024 • 02:15 AM</Text>
                    </View>
                </View>
                <View style={styles.ordertimeinescontainer}>
                    <FontAwesome name="circle" size={10} color="#735C00" />
                    <View>
                        <Text style={styles.orderstaustxt1}>In Transit</Text>
                        <Text style={{ color: '#564241', fontSize: 14, fontWeight: '400' }}>Package is on its way to Lagos Hub.</Text>
                        <Text style={styles.orderstausdate1}>May 19, 2024 • 02:15 AM</Text>
                    </View>
                </View>
                <View style={styles.ordertimeinescontainer}>
                    <FontAwesome name="circle" size={10} color="#E9E2D3" />
                    <View>
                        <Text style={styles.orderstaustxt2}>Processing</Text>
                        <Text style={styles.orderstausdate2}>Estimated: May 24, 2024</Text>
                    </View>
                </View>
            </View>

            <View style={styles.projectsummarycontainer}>
                <Text style={styles.productsummaryheader}>Product Summary</Text>
                <View style={styles.productsummarydetails}>
                    <Image source={require('../../assets/images/leatherbag1.jpg')} style={styles.leather} />
                    <View>
                        <Text style={styles.pname}>Maison Luxe</Text>
                        <Text style={styles.pname}>Handbag</Text>
                        <Text style={styles.pmname}>Color:Deep Burgendy|</Text>
                        <Text style={styles.pmname}>Material:Genuine Leather</Text>
                        <View style={styles.pqpcontainer}>
                            <View>
                                <Text style={styles.pqpname}>QUANTITY</Text>
                                <Text style={styles.pquname1}>1 Unit</Text>
                            </View>
                            <View>
                                <Text style={styles.pqpname}>UNIT PRICE</Text>
                                <Text style={styles.pquname2}>₦45,000</Text>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={{ borderWidth: 0.5, borderColor: '#ccc' }}></View>
                <View style={styles.totalcontainer}>
                    <Text style={styles.totaltxt}>SubTotal</Text>
                    <Text style={styles.totaltxt1}>₦45,000</Text>
                </View>
                <View style={styles.totalcontainer1}>
                    <Text style={styles.totaltxt}>Shipping</Text>
                    <Text style={styles.totaltxt1}>₦2500</Text>
                </View>
                <View style={{ borderWidth: 0.5, borderColor: '#ccc' }}></View>
                <View style={styles.grandtotal}>
                    <Text style={styles.grandtotaltxt}>Grand Total</Text>
                    <Text style={styles.grandtotaltxt}>₦47,000</Text>
                </View>
            </View>

            <View style={styles.customerinfocontainer}>
                <View style={styles.customerinfo}>
                    <MaterialIcons name="person-outline" size={22} color="#410007" />
                    <Text style={styles.cutomerinfotag}>Customer Info</Text>
                </View>
                <Text style={styles.cname}>CUSTOMER NAME</Text>
                <Text style={styles.cutname}>Amara Nwosu</Text>
                <Text style={styles.cname}>DELIVERY ADDRESS</Text>
                <Text style={styles.address}>Plot 42, Victoria Island Annex,</Text>
                <Text style={styles.address}>Lagos, Nigeria, 101241</Text>
                <Text style={styles.cname}>LOGISTICS PARTNER</Text>
                <Text style={styles.address}>GIG Logistics - Tracking: GIG-8820412</Text>
            </View>
            <TouchableOpacity style={styles.markdeliverbtn} onPress={()=>{navigation.navigate('Home')}}>
                <MaterialIcons name="check-circle" size={24} color="#fff" />
                <Text style={styles.markdelivertxt}>Mark Delivered</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.contactbuyerbtn}>
                <MaterialIcons name='mail-outline' size={24} color="#410007" />
                <Text style={styles.contacttxt}>Contact Buyer</Text>
            </TouchableOpacity>
            <Text style={{ color: '#635E53', fontSize: 12, fontWeight: '600' ,textAlign:'center',marginBottom:15}}>RAISE DISPUTE OR SUPPORT TICKET</Text>

        </ScrollView>
    )
}

export default Orderdetails

const styles = StyleSheet.create({
    headercontainer: {
        paddingTop: 20,
        paddingBottom: 20,
        backgroundColor: '#410007',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center'
    },
    headerlogotxt: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '400'
    },
    headeritems: {
        flexDirection: 'row',
        gap: 20,
        alignItems: 'center',
        justifyContent: 'center'
    },
    profilecontainer: {
        width: 20,
        height: 20,
        borderWidth: 1,
        borderColor: "#fff"
    },
    imguser: {
        width: 35,
        height: 35,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: '#fff'
    },
    orderidcontainer: {
        backgroundColor: '#630D16',
        marginVertical: 25,
        marginHorizontal: 20,
        borderWidth: 1,
        borderRadius: 12,
        padding: 24
    },
    orderidno: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600'
    },
    orderidnumber: {
        color: '#ffffff',
        fontSize: 24,
        fontWeight: '600',
        marginTop: 8
    },
    orderidscontainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
        marginTop: 20
    },
    orderintra: {
        backgroundColor: '#CBA72F',
        paddingVertical: 4,
        paddingHorizontal: 12,
        borderRadius: 12,
        color: '#4E3D00',
        fontSize: 12,
        fontWeight: '600'
    },
    orderdate: {
        backgroundColor: '#ffffff26',
        color: '#fff',
        paddingVertical: 4,
        paddingHorizontal: 12,
        borderRadius: 12,
        fontSize: 12,
        fontWeight: '600'
    },
    ordertimelinecontainer: {
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#E9E2D3',
        borderRadius: 12,
        padding: 24,
        marginHorizontal: 20
    },
    ordertimelineheader: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center'
    },
    ordertimelinetxt: {
        color: '#1B1C1C',
        fontSize: 16,
        fontWeight: '400'
    },
    ordertimeinescontainer: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 20,
        marginLeft: 15
    },
    orderstaustxt: {
        color: '#410007',
        fontSize: 20,
        fontWeight: '600'
    },
    orderstausdate: {
        color: '#635E53',
        fontSize: 14,
        fontWeight: '400'
    },
    orderstaustxt1: {
        color: '#735C00',
        fontSize: 20,
        fontWeight: '600'
    },
    orderstausdate1: {
        color: '#635E53',
        fontSize: 12,
        fontWeight: '600'
    },
    orderstaustxt2: {
        color: '#1B1C1C',
        fontSize: 20,
        fontWeight: '600'
    },
    orderstausdate2: {
        color: '#1B1C1C',
        fontSize: 14,
        fontWeight: '400'
    },
    projectsummarycontainer: {
        backgroundColor: '#ffffff',
        marginHorizontal: 25,
        marginVertical: 20,
        borderRadius: 12,
        padding: 32
    },
    productsummaryheader: {
        color: '#1B1C1C',
        fontSize: 16,
        fontWeight: '400'
    },
    productsummarydetails: {
        marginTop: 25,
        flexDirection: 'row',
        gap: 10,
        alignItems: 'flex-start'
    },
    leather: {
        height: 96,
        width: 96,
        borderRadius: 8
    },
    pname: {
        color: '#410007',
        fontSize: 20,
        fontWeight: '600'
    },
    pmname: {
        color: '#564241',
        fontSize: 14,
        fontWeight: '400'
    },
    pqpcontainer: {
        flexDirection: 'row',
        marginTop: 20,
        gap: 10,
        alignItems: 'center',
        marginBottom: 20
    },
    pqpname: {
        color: '#635E53',
        fontSize: 12,
        fontWeight: '600'
    },
    pquname1: {
        color: '#1B1C1C',
        fontSize: 16,
        fontWeight: '400'
    },
    pquname2: {
        color: '#410007',
        fontSize: 20,
        fontWeight: '600'
    },
    totalcontainer: {
        flexDirection: 'row',
        marginTop: 20,
        justifyContent: 'space-between'
    },
    totalcontainer1: {
        flexDirection: 'row',
        marginTop: 5,
        justifyContent: 'space-between',
        marginBottom: 10
    },
    totaltxt: {
        color: '#635E53',
        fontSize: 14,
        fontWeight: '400'
    },
    totaltxt1: {
        color: '#1B1C1C',
        fontSize: 14,
        fontWeight: '700'
    },
    grandtotal: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10
    },
    grandtotaltxt: {
        color: '#410007',
        fontWeight: '600',
        fontSize: 20
    },
    customerinfocontainer: {
        backgroundColor: '#ffffff',
        marginHorizontal: 26,
        borderWidth: 1,
        borderRadius: 12,
        borderColor: '#E9E2D3',
        padding: 32
    },
    customerinfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    },
    cutomerinfotag: {
        color: '#1B1C1C',
        fontSize: 16,
        fontWeight: '400'
    },
    cname: {
        marginTop: 15,
        color: '#635E53',
        fontSize: 12,
        fontWeight: '600'
    },
    cutname: {
        color: '#1B1C1C',
        fontSize: 20,
        fontWeight: '600'
    },
    address: {
        color: '#1B1C1C',
        fontSize: 16,
        fontWeight: '400'
    },
    markdeliverbtn: {
        backgroundColor: '#410007',
        borderRadius: 12,
        marginHorizontal: 28,
        marginVertical: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        paddingHorizontal: 24,
        gap: 10
    },
    markdelivertxt: {
        color: '#fff',
        fontSize: 20,
        fontWeight: '600'
    },
    contactbuyerbtn: {
        backgroundColor: '#fff',
        borderRadius: 12,
        borderColor: '#410007',
        borderWidth: 2,
        marginHorizontal: 28,
        // marginTop: 1,
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        paddingHorizontal: 24,
        gap: 10
    },
    contacttxt: {
        color: '#410007',
        fontSize: 20,
        fontWeight: '600'
    }


})