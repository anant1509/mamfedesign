import { StyleSheet, Text, TextInput, View } from 'react-native'
import { TouchableOpacity, Image } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
// import Feather from '@expo/vector-icons/Feather';
import { ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import React from 'react'

const Analytics = () => {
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
      <View style={styles.analyticsheadercontainer}>
        <Text style={styles.headertxt1}>INVENTORY MANAGEMENT</Text>
        <Text style={styles.headertxt2}>Review & Import</Text>
        <Text style={styles.headertxt3}>Confirm the pricing and stock levels for your
          selected luxury items before they go live on
          your storefront.</Text>
      </View>
      <View style={styles.storecontainer}>
        <View style={styles.storeitemcontainer}>
          <Image source={require('../../assets/images/watchstore.png')} style={styles.watchstoreimg} />
          <View style={styles.storeintemcontainer}>
            <View>
              <Text style={styles.itemsname}>MAMFE Chrono One</Text>
              <Text style={styles.itemsdate}>SKU: MF-CH-2024-01</Text>
            </View>
            <Text style={styles.itemcategory}>Liabrary Item</Text>
          </View>
        </View>
        <View style={styles.pricecontainer}>
          <Text style={styles.priceheader}>Selling Price (USD)</Text>
          <View style={styles.priceinputcontainer}>
            <Text style={styles.dollar}>$</Text>
            <TextInput placeholder='249.00' style={styles.inputprice} placeholderTextColor="#1C1B1B" />
          </View>
        </View>
        <View style={styles.pricecontainer}>
          <Text style={styles.priceheader}>Stock Quantity</Text>
          <View style={styles.priceinputcontainer}>
            {/* <Text style={styles.dollar}>$</Text> */}
            <TextInput placeholder='15' style={styles.inputprice} placeholderTextColor="#1C1B1B" />
          </View>
        </View>
      </View>

      <View style={styles.storecontainer}>
        <View style={styles.storeitemcontainer}>
          <Image source={require('../../assets/images/camera.png')} style={styles.watchstoreimg} />
          <View style={styles.storeintemcontainer}>
            <View>
              <Text style={styles.itemsname}>Optic Elite V3</Text>
              <Text style={styles.itemsdate}>SKU: MF-OP-V3-X</Text>
            </View>
            <Text style={styles.itemcategory}>Liabrary Item</Text>
          </View>
        </View>
        <View style={styles.pricecontainer}>
          <Text style={styles.priceheader}>Selling Price (USD)</Text>
          <View style={styles.priceinputcontainer}>
            <Text style={styles.dollar}>$</Text>
            <TextInput placeholder='899.99' style={styles.inputprice} placeholderTextColor="#1C1B1B" />
          </View>
        </View>
        <View style={styles.pricecontainer}>
          <Text style={styles.priceheader}>Stock Quantity</Text>
          <View style={styles.priceinputcontainer}>
            {/* <Text style={styles.dollar}>$</Text> */}
            <TextInput placeholder='15' style={styles.inputprice} placeholderTextColor="#1C1B1B" />
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.btnstore} onPress={() => { navigation.navigate('Analyticsdashboard') }}>
        <Text style={styles.btnstoretxt}>Continue</Text>
        <Ionicons name='arrow-forward' size={20} color="#fff" />
      </TouchableOpacity>
    </ScrollView>
  )
}

export default Analytics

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
  analyticsheadercontainer: {
    marginHorizontal: 20,
    marginVertical: 20,
  },
  headertxt1: {
    color: '#755A1D',
    fontSize: 14,
    fontWeight: '600'
  },
  headertxt2: {
    color: '#1C1B1B',
    fontSize: 32,
    fontWeight: '700'
  },
  headertxt3: {
    color: '#58413F',
    fontSize: 16,
    fontWeight: '400'
  },
  storecontainer: {
    marginHorizontal: 15,
    padding: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#EBE7E7',
    marginBottom: 20
  },
  storeitemcontainer: {
    position: 'relative'
  },
  watchstoreimg: {
    width: 290,
    height: 190,
    borderRadius: 4,
  },
  storeintemcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 20
  },
  itemsname: {
    color: '#1C1B1B',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8
  },
  itemsdate: {
    color: '#58413F',
    fontSize: 16,
    fontWeight: '400'
  },
  itemcategory: {
    backgroundColor: '#FFDAD633',
    color: '#6A020A',
    fontSize: 12,
    fontWeight: '500',
    paddingHorizontal: 12,
    paddingTop: 3,
    paddingBottom: 4
  },
  pricecontainer: {
    marginVertical: 15
  },
  priceheader: {
    color: '#58413F',
    fontSize: 12,
    fontWeight: '500'
  },
  priceinputcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: '#8B716E4D',
    paddingVertical: 5,
    marginTop: 10,
    paddingLeft: 16,
    paddingRight: 16
  },
  dollar: {
    color: '#58413F',
    fontSize: 16,
    fontWeight: '500'
  },
  inputprice: {
    color: '#1C1B1B',
    fontSize: 16,
    fontWeight: '400',
    width: '100%'
  },
  btnstore: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    marginHorizontal: 30,
    borderRadius: 5,
    backgroundColor: "#6A020A",
    padding: 15,
    marginBottom: 20
  },
  btnstoretxt: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '400'
  }

})