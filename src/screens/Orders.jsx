import { ScrollView, StyleSheet, Text, View, Image, TouchableOpacity, TextInput } from 'react-native'
import Octicons from '@expo/vector-icons/Octicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import Entypo from '@expo/vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';
import React from 'react'

const Orders = () => {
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
      <View style={styles.ordermaincontainer}>
        <Text style={styles.ordertxt}>DASHBOARD</Text>
        <Text style={styles.ordertxt1}>My Orders</Text>
        <View style={styles.searchinputcontainer}>
          <Ionicons name="search" size={22} color="black" />
          <TextInput placeholder='Search orders , customers...' placeholderTextColor='#6B7280' style={styles.inputsearch} />
        </View>
        <View style={styles.orderallcontainer}>
          <TouchableOpacity>
            <Text style={styles.orderalltxt1}>All</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.orderalltxt2}>Pending/CD</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.orderalltxt2}>Shipping/ED</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.orderconditionscontainer}>
          <View style={styles.ordercondition}>
            <Text style={styles.orderconditiontxt}>TOTAL ORDERS</Text>
            <Text style={styles.orderconditiontxt1}>86</Text>
            <Text style={styles.orderconditiontxt2}>↑ 12% this week</Text>
          </View>
          <View style={styles.ordercondition}>
            <Text style={styles.orderconditiontxt}>ORDER VALUE </Text>
            <Text style={styles.orderconditiontxt1}>₦1.4M</Text>
            <Text style={styles.orderconditiontxt2}>↑ 5.2% growth</Text>
          </View>
        </View>

        <View style={styles.orderconditionscontainer}>
          <View style={styles.ordercondition}>
            <Text style={styles.orderconditiontxt}>ACTIVE</Text>
            <Text style={styles.orderconditiontxt1}>12</Text>
            <Text style={styles.orderconditiontxt3}>Needs attention</Text>
          </View>
          <View style={styles.ordercondition}>
            <Text style={styles.orderconditiontxt}>COMPLETED</Text>
            <Text style={styles.orderconditiontxt1}>74</Text>
            <Text style={styles.orderconditiontxt2}>↑ 2% this week</Text>
          </View>
        </View>
      </View>
      <View style={styles.recenthistorymaincontainer}>
        <View style={styles.recentorderscontainer}>
          <Text style={styles.recentordertxt}>Recent Orders</Text>
          <TouchableOpacity style={styles.viewallcontainer}>
            <Text style={styles.viewalltxt}>View All</Text>
            <Ionicons name='arrow-forward' size={20} color="#410007" />
          </TouchableOpacity>
        </View>
        <View style={styles.iteminfotab}>
          <Text style={styles.itemtabtxt}>PRODUCT</Text>
          <Text style={styles.itemtabtxt}>DATE/TIME</Text>
          <Text style={styles.itemtabtxt}>AMOUNT</Text>
        </View>
        <TouchableOpacity style={styles.orderallitemcontainer} onPress={() => { navigation.navigate('Ordersdetail') }}>

          <View style={styles.imgorderscontainer}>
            <Image source={require('../../assets/images/bagimg.jpg')} style={styles.orderscontainerimg} />
            <View>
              <Text style={styles.pname}>Maison</Text>
              <Text style={styles.pname}> Luxe</Text>
              <Text style={styles.pname}>Handbag</Text>
              <Text style={styles.poname}>Order</Text>
              <Text style={styles.poname}>#32456</Text>
            </View>
          </View>
          <View>
            <Text style={styles.datetxt}>Oct 12</Text>
            <Text style={styles.datetxt}>2023</Text>
            <Text style={styles.timetxt}>02:45 PM</Text>
          </View>
          <Text style={styles.amounttxt}>₦45,000</Text>
        </TouchableOpacity>
        <View style={{ borderWidth: 0.5, borderColor: '#ccc' }}></View>

        <TouchableOpacity style={styles.orderallitemcontainer} onPress={() => { navigation.navigate('Ordersdetail') }}>

          <View style={styles.imgorderscontainer}>
            <Image source={require('../../assets/images/watch1img.jpg')} style={styles.orderscontainerimg} />
            <View>
              <Text style={styles.pname}>Chrome</Text>
              <Text style={styles.pname}>Elite</Text>
              <Text style={styles.pname}>Watch</Text>
              <Text style={styles.poname}>Order</Text>
              <Text style={styles.poname}>#32455</Text>
            </View>
          </View>
          <View>
            <Text style={styles.datetxt}>Oct 12</Text>
            <Text style={styles.datetxt}>2023</Text>
            <Text style={styles.timetxt}>11:20 PM</Text>
          </View>
          <Text style={styles.amounttxt}>₦125,000</Text>
        </TouchableOpacity>
        <View style={{ borderWidth: 0.5, borderColor: '#ccc' }}></View>

        <TouchableOpacity style={styles.orderallitemcontainer} onPress={() => { navigation.navigate('Ordersdetail') }}>

          <View style={styles.imgorderscontainer}>
            <Image source={require('../../assets/images/headphone1img.jpg')} style={styles.orderscontainerimg} />
            <View>
              <Text style={styles.pname}>Noir Hi-fi</Text>
              <Text style={styles.pname}> Head</Text>
              <Text style={styles.pname}>Phones</Text>
              <Text style={styles.poname}>Order</Text>
              <Text style={styles.poname}>#32454</Text>
            </View>
          </View>
          <View>
            <Text style={styles.datetxt}>Oct 11</Text>
            <Text style={styles.datetxt}>2023</Text>
            <Text style={styles.timetxt}>09:15 PM</Text>
          </View>
          <Text style={styles.amounttxt}>₦68,000</Text>
        </TouchableOpacity>
        <View style={{ borderWidth: 0.5, borderColor: '#ccc' }}></View>

        <TouchableOpacity style={styles.orderallitemcontainer} onPress={() => { navigation.navigate('Ordersdetail') }}>

          <View style={styles.imgorderscontainer}>
            <Image source={require('../../assets/images/shoesimg.jpg')} style={styles.orderscontainerimg} />
            <View style={{ alignItems: 'center' }}>
              <Text style={styles.pname}>Premium</Text>
              <Text style={styles.pname}> Sneakers</Text>
              {/* <Text style={styles.pname}>Handbag</Text> */}
              <Text style={styles.poname}>Order</Text>
              <Text style={styles.poname}>#32456</Text>
            </View>
          </View>
          <View>
            <Text style={styles.datetxt}>Oct 11</Text>
            <Text style={styles.datetxt}>2023</Text>
            <Text style={styles.timetxt}>04:30 PM</Text>
          </View>
          <Text style={styles.amounttxt}>₦32,000</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

export default Orders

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
  ordermaincontainer: {
    marginHorizontal: 20,
    marginVertical: 25
  },
  ordertxt: {
    color: '#410007',
    fontSize: 12,
    fontWeight: '600'
  },
  ordertxt1: {
    color: '#410007',
    fontSize: 24,
    fontWeight: '600'
  },
  searchinputcontainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    borderWidth: 1,
    marginTop: 20,
    paddingVertical: 5,
    paddingHorizontal: 5,
    borderRadius: 12
  },
  inputsearch: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '400',
    width: '100%'
  },
  orderallcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 6,
    alignItems: 'center',
    paddingRight: 20,
    marginTop: 28
  },
  orderalltxt1: {
    backgroundColor: '#410007',
    color: '#fff',
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 28,
    fontSize: 12,
    fontWeight: '600'
  },
  orderalltxt2: {
    backgroundColor: '#E9E2D3',
    color: '#696458',
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 26,
    fontSize: 12,
    fontWeight: '600'
  },
  orderconditionscontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 28
  },
  ordercondition: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderColor: '#E9E2D3',
    padding: 25,
    borderWidth: 1
  },
  orderconditiontxt: {
    color: '#635E53',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 5
  },
  orderconditiontxt1: {
    color: '#410007',
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 5

  },
  orderconditiontxt2: {
    color: '#735C00',
    fontSize: 12,
    fontWeight: '600'
  },
  orderconditiontxt3: {
    color: '#BA1A1A',
    fontSize: 12,
    fontWeight: '600'
  },
  recenthistorymaincontainer: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    borderRadius: 12,
    borderColor: '#E9E2D3',
    borderWidth: 1,
    marginBottom: 20
    // paddingVertical: 20,
    // paddingHorizontal: 20
  },
  recentorderscontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 20,
    marginHorizontal: 20
  },
  recentordertxt: {
    color: '#410007',
    fontSize: 20,
    fontWeight: '600'
  },
  viewallcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5
  },
  viewalltxt: {
    color: '#410007',
    fontSize: 12,
    fontWeight: '600'
  },
  iteminfotab: {
    flexDirection: 'row',
    backgroundColor: '#F6F3F2',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 20
  },
  itemtabtxt: {
    color: '#635E53',
    fontSize: 12,
    fontWeight: '600'
  },
  imgorderscontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  orderscontainerimg: {
    height: 48,
    width: 48
  },
  orderallitemcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 20
  },
  pname: {
    color: '#410007',
    fontSize: 14,
    fontWeight: '600'
  },
  poname: {
    color: '#635E53',
    fontSize: 12,
    fontWeight: '600'
  },
  datetxt: {
    color: '#410007',
    fontSize: 14,
    fontWeight: '400'
  },
  timetxt: {
    color: '#635E53',
    fontSize: 12,
    fontWeight: '600'
  },
  amounttxt: {
    color: '#410007',
    fontSize: 14,
    fontWeight: '700'
  }
})