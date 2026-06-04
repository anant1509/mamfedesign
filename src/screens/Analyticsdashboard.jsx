import { StyleSheet, Text, View } from 'react-native'
import { TouchableOpacity, Image, ScrollView } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react'

const Analyticsdashboard = () => {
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
      <View style={styles.anlyticsdahboardcontainer}>
        <Text style={styles.antxt}>Analytics</Text>
        <Text style={styles.antxt1}>PERFORMANCE OVERVIEW</Text>
      </View>
      <View style={styles.anlyticstime}>
        <TouchableOpacity>
          <Text style={styles.attxt1}>Today</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.attxt}>Week</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.attxt}>Month</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.attxt}>Year</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.revenuemaincontainer}>
        <View style={styles.revenunamecontainer}>
          <Text style={styles.revenueheader}>TOTAL REVENUE</Text>
          <Entypo name="dots-three-vertical" size={20} color="#FFFFFFB2" />
        </View>
        <Text style={styles.revenuenum}>₦2,450,800</Text>
        <View style={styles.overlaycontainer}>
          <MaterialCommunityIcons name="trending-up" size={20} color="#fff" />
          <Text style={styles.overlaytxt}>+12.4% vs last month</Text>
        </View>
        <View style={styles.chartrevenueimgcontainer}>
          <Image source={require('../../assets/images/chartrevenue.png')} style={styles.chartrevenue} />
        </View>
      </View>
      <View style={styles.articlescontainer}>
        <View style={styles.articleinfo}>
          <SimpleLineIcons name="bag" size={20} color="#410007" />
          <Text style={styles.articaltxt}>ORDERS</Text>
          <Text style={styles.articaltxt1}>185</Text>
          <Text style={styles.articaltxt2}>↑ 8.2% vs prev.</Text>
        </View>
        <View style={styles.articleinfo}>
          <FontAwesome6 name="user-group" size={20} color="#410007" />
          <Text style={styles.articaltxt}>NEW CLIENTS</Text>
          <Text style={styles.articaltxt1}>47</Text>
          <Text style={styles.articaltxt2}>↑ 5.1% vs prev.</Text>
        </View>
      </View>
      <View style={styles.articlescontainer}>
        <View style={styles.articleinfo}>
          <Ionicons name="eye-outline" size={24} color="#410007" />
          <Text style={styles.articaltxt}>PAGE VIEWS</Text>
          <Text style={styles.articaltxt1}>12.4K</Text>
          <Text style={styles.articaltxt2}>↓ 2.4% vs prev.</Text>
        </View>
        <View style={styles.articleinfo}>
          <FontAwesome5 name="money-bill" size={24} color="#410007" />
          <Text style={styles.articaltxt}>AVG.VALUE</Text>
          <Text style={styles.articaltxt1}>₦13.5K</Text>
          <Text style={styles.articaltxt2}>↑ 11.0% vs prev.</Text>
        </View>
      </View>
      <View style={styles.topproductscontainer}>
        <View style={styles.topproductheader}>
          <Text style={styles.topproducttxt}>Top Performing Products</Text>
          <TouchableOpacity>
            <Text style={styles.topallproduct}>VIEW ALL</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.topproductdetailcontainer}>
          <View style={styles.topproductimg}>
            <Image source={require('../../assets/images/topwatch.jpg')} style={styles.topwatchimg} />
            <View>
              <Text style={styles.toppname}>Minimalist</Text>
              <Text style={styles.toppname}>Elite Watch</Text>
              <Text style={styles.toppcategory}>TIMEPIECES</Text>
            </View>
          </View>
          <View>
            <Text style={styles.toppprice}>₦185,200</Text>
            <Text style={styles.toppnum}>42 SALES</Text>
          </View>
        </View>
        <View style={styles.topproductdetailcontainer}>
          <View style={styles.topproductimg}>
            <Image source={require('../../assets/images/topbag.jpg')} style={styles.topwatchimg} />
            <View>
              <Text style={styles.toppname}>Maison Luxe</Text>
              <Text style={styles.toppname}>Handbag</Text>
              <Text style={styles.toppcategory}>ACCESSORIES</Text>
            </View>
          </View>
          <View>
            <Text style={styles.toppprice}>₦92,500</Text>
            <Text style={styles.toppnum}>38 SALES</Text>
          </View>
        </View>
        <View style={styles.topproductdetailcontainer}>
          <View style={styles.topproductimg}>
            <Image source={require('../../assets/images/topheadphone.jpg')} style={styles.topwatchimg} />
            <View>
              <Text style={styles.toppname}>Noise-Cancel</Text>
              <Text style={styles.toppname}>Headphones</Text>
              <Text style={styles.toppcategory}>ELECTRONICS</Text>
            </View>
          </View>
          <View>
            <Text style={styles.toppprice}>₦64,700</Text>
            <Text style={styles.toppnum}>31 SALES</Text>
          </View>
        </View>
      </View>
      <View style={styles.salescategorycontainer}>
        <Text style={styles.salescategoryheader}>Sales by Category</Text>
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <View style={styles.categorycontainer}>
            <Text style={styles.categorynum}>100%</Text>
            <Text style={styles.categoryname}>Total</Text>
          </View>
        </View>
        <View style={styles.salescategorynamecontainer}>
          <View style={styles.salescategoryname}>
            <FontAwesome name="circle" size={12} color="#410007" />
            <Text style={styles.salescategoryitem}>Watches</Text>
          </View>
          <Text style={styles.salescategoryitem1}>45%</Text>
        </View>
        <View style={styles.salescategorynamecontainer}>
          <View style={styles.salescategoryname}>
            <FontAwesome name="circle" size={12} color="#735C00" />
            <Text style={styles.salescategoryitem}>Bags</Text>
          </View>
          <Text style={styles.salescategoryitem1}>30%</Text>
        </View>
        <View style={styles.salescategorynamecontainer}>
          <View style={styles.salescategoryname}>
            <FontAwesome name="circle" size={12} color="#FFDAD8" />
            <Text style={styles.salescategoryitem}>Electronics</Text>
          </View>
          <Text style={styles.salescategoryitem1}>25%</Text>
        </View>
      </View>
    </ScrollView>
  )
}

export default Analyticsdashboard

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
  anlyticsdahboardcontainer: {
    marginVertical: 20,
    marginHorizontal: 20
  },
  antxt: {
    color: '#410007',
    fontSize: 24,
    fontWeight: '600'
  },
  antxt1: {
    color: '#635E53',
    fontSize: 16,
    fontWeight: '400'
  },
  anlyticstime: {
    backgroundColor: '#E9E2D3',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderRadius: 20,
    marginRight: 70,
    marginLeft: 20,
    paddingVertical: 10
  },
  attxt1: {
    backgroundColor: '#FCF9F8',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 16
  },
  attxt: {
    color: '#635E53',
    fontSize: 16,
    fontWeight: '400'
  },
  revenuemaincontainer: {
    backgroundColor: '#410007',
    borderRadius: 12,
    padding: 32,
    marginHorizontal: 20,
    marginVertical: 20
  },
  revenunamecontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  revenueheader: {
    color: '#FFFFFFB2',
    fontSize: 16,
    fontWeight: '400'
  },
  revenuenum: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '400'
  },
  overlaycontainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 12,
    backgroundColor: '#82252A4D',
    borderRadius: 15,
    borderColor: '#82252A80',
    marginTop: 10
  },
  overlaytxt: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '400'
  },
  chartrevenueimgcontainer: {
    position: 'relative'
  },
  chartrevenue: {
    width: 260,
    height: 150,
    resizeMode: 'contain'
  },
  articlescontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 10
  },
  articleinfo: {
    backgroundColor: '#fff',
    padding: 16,
    width: 150,
    // padding: 24,
    borderRadius: 12,
    borderColor: '#F5E6CC',
    borderWidth: 1,
    alignItems: 'flex-start'
  },
  articaltxt: {
    color: '#635E53',
    fontSize: 16,
    fontWeight: '400',
    marginTop: 14
  },
  articaltxt1: {
    color: '#410007',
    fontSize: 16,
    fontWeight: '400',
    marginTop: 14
  },
  articaltxt2: {
    color: '#735C00',
    fontSize: 10,
    fontWeight: '400',
    marginTop: 14
  },
  topproductscontainer: {
    backgroundColor: '#fff',
    marginHorizontal: 24,
    marginVertical: 22,
    borderWidth: 1,
    borderRadius: 12,
    padding: 32,
    borderColor: '#F5E6CC'
  },
  topproductheader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 15
  },
  topproducttxt: {
    color: '#410007',
    fontSize: 16,
    fontWeight: '400',
  },
  topallproduct: {
    color: '#735C00',
    fontSize: 16,
    fontWeight: '400',
  },
  topproductdetailcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 25,
    gap: 30
  },
  topproductimg: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  topwatchimg: {
    height: 50,
    width: 50,
    borderRadius: 4
  },
  toppname: {
    color: '#1B1C1C',
    fontSize: 16,
    fontWeight: '700'
  },
  toppcategory: {
    color: '#635E53',
    fontSize: 10,
    fontWeight: '400'
  },
  toppprice: {
    color: '#410007',
    fontSize: 16,
    fontWeight: '700'
  },
  toppnum: {
    textAlign: 'right',
    color: '#735C00',
    fontSize: 10,
    fontWeight: '400'
  },
  salescategorycontainer: {
    backgroundColor: '#fff',
    marginHorizontal: 30,
    padding: 32,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: '#F5E6CC',
    marginVertical: 20
  },
  salescategoryheader: {
    color: '#410007',
    fontSize: 16,
    fontWeight: '400'
  },
  categorycontainer: {
    borderWidth: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 30,
    height: 160,
    width: 160,
    borderRadius: 80,
    borderColor: '#735C00'
  },
  categorynum: {
    color: '#410007',
    fontSize: 16,
    fontWeight: '400'
  },
  categoryname: {
    color: '#635E53',
    fontSize: 16,
    fontWeight: '400'
  },
  salescategorynamecontainer: {
    flexDirection: 'row',
    // alignItems:'center',
    justifyContent: 'space-between',
    marginVertical: 8
  },
  salescategoryname: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  salescategoryitem: {
    color: '#1B1C1C',
    fontSize: 16,
    fontWeight: '400'
  },
  salescategoryitem1: {
    color: '#635E53',
    fontSize: 16,
    fontWeight: '400'
  }



})