import { StyleSheet, Text, TextInput, View } from 'react-native'
import { ScrollView, TouchableOpacity, Image, } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import React from 'react'

const Products = () => {
  const navigation = useNavigation();
  return (
    <View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View>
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
          <View style={styles.searchproductcontainer}>
            <Text style={styles.productname}>My Products</Text>
            <View style={styles.searchinputcontainer}>
              <Ionicons name="search" size={22} color="#FFFFFF99" />
              <TextInput placeholder='Search Products' placeholderTextColor='#FFFFFF99' style={styles.searchproductinput} />
            </View>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer} contentContainerStyle={styles.categoriesContent}>
            <TouchableOpacity style={styles.categorybadge1}>
              <Text style={styles.categorytxt1}>All</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categorybadge}>
              <Text style={styles.categorytxt}>Bags</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categorybadge}>
              <Text style={styles.categorytxt}>Watches</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categorybadge}>
              <Text style={styles.categorytxt}>Footwear</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categorybadge}>
              <Text style={styles.categorytxt}>Jewelry</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categorybadge}>
              <Text style={styles.categorytxt}>Apparel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categorybadge}>
              <Text style={styles.categorytxt}>Accessories</Text>
            </TouchableOpacity>
          </ScrollView>

          <View style={styles.productcontainer}>
            <View style={styles.productitem}>
              <View style={styles.productimgcontainer}>
                <Image source={require('../../assets/images/bags.jpg')} style={styles.piimg} />
                <View style={styles.itemstatus}>
                  <Text style={styles.itemstxt}>IN STOCK</Text>
                </View>
              </View>
              <View style={styles.productitemdetial}>
                <Text style={styles.productiname}>Bags</Text>
                <Text style={styles.piname}>Maison Luxe</Text>
                <Text style={styles.piname}>Handbag</Text>
                <Text style={styles.piprice}>₦85,000</Text>
              </View>
            </View>
            <View style={styles.productitem}>
              <View style={styles.productimgcontainer}>
                <Image source={require('../../assets/images/watchs.jpg')} style={styles.piimg} />
                <View style={styles.itemstatus2}>
                  <Text style={styles.itemstxt2}>LOW STOCK</Text>
                </View>
              </View>
              <View style={styles.productitemdetial}>
                <Text style={styles.productiname}>WATCHES</Text>
                <Text style={styles.piname}>Classic Elite</Text>
                <Text style={styles.piname}>Watch</Text>
                <Text style={styles.piprice}>₦145,000</Text>
              </View>
            </View>
          </View>

          <View style={styles.productcontainer}>
            <View style={styles.productitem}>
              <View style={styles.productimgcontainer}>
                <Image source={require('../../assets/images/shoes.jpg')} style={styles.piimg} />
                <View style={styles.itemstatus}>
                  <Text style={styles.itemstxt}>IN STOCK</Text>
                </View>
              </View>
              <View style={styles.productitemdetial}>
                <Text style={styles.productiname}>FOOTWEAR</Text>
                <Text style={styles.piname}>Premium</Text>
                <Text style={styles.piname}>Sneakers</Text>
                <Text style={styles.piprice}>₦55,000</Text>
              </View>
            </View>
            <View style={styles.productitem}>
              <View style={styles.productimgcontainer}>
                <Image source={require('../../assets/images/locate.jpg')} style={styles.piimg} />
                <View style={styles.itemstatus4}>
                  <Text style={styles.itemstxt4}>OUT OF STOCK</Text>
                </View>
              </View>
              <View style={styles.productitemdetial}>
                <Text style={styles.productiname}>JEWELRY</Text>
                <Text style={styles.piname}>Ruby Heart</Text>
                <Text style={styles.piname}>Pendant</Text>
                <Text style={styles.piprice}>₦72,000</Text>
              </View>
            </View>
          </View>

          <View style={styles.productcontainer1}>
            <View style={styles.productitem}>
              <View style={styles.productimgcontainer}>
                <Image source={require('../../assets/images/jacket.jpg')} style={styles.piimg} />
                <View style={styles.itemstatus}>
                  <Text style={styles.itemstxt}>IN STOCK</Text>
                </View>
              </View>
              <View style={styles.productitemdetial}>
                <Text style={styles.productiname}>APPAREL</Text>
                <Text style={styles.piname}>Suede Artisan</Text>
                <Text style={styles.piname}>Jacket</Text>
                <Text style={styles.piprice}>₦120,000</Text>
              </View>
            </View>
            <View style={styles.productitem}>
              <View style={styles.productimgcontainer}>
                <Image source={require('../../assets/images/sunglasses.jpg')} style={styles.piimg} />
                <View style={styles.itemstatus}>
                  <Text style={styles.itemstxt}>IN STOCK</Text>
                </View>
              </View>
              <View style={styles.productitemdetial}>
                <Text style={styles.productiname}>ACCESORIES</Text>
                <Text style={styles.piname}>Tortoise Shell</Text>
                <Text style={styles.piname}>Frames</Text>
                <Text style={styles.piprice}>₦45,000</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      <TouchableOpacity style={styles.additems} onPress={() => { navigation.navigate('Analytics') }}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View >
  )
}

export default Products

const styles = StyleSheet.create({
  headercontainer: {
    paddingTop: 20,
    paddingBottom: 20,
    backgroundColor: '#410007',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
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
  searchproductcontainer: {
    backgroundColor: '#410007',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40
  },
  productname: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '400'
  },
  searchinputcontainer: {
    backgroundColor: '#FFFFFF1A',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 17,
    paddingVertical: 5,
    borderRadius: 12,
    marginTop: 15
  },
  searchproductinput: {
    width: '100%',
    color: '#fff'
  },
  categoriesContainer: {
    marginTop: 24,
  },
  categoriesContent: {
    paddingHorizontal: 20,
    gap: 10,
    alignItems: 'center',
  },
  categorybadge1: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#410007',
  },
  categorybadge: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#E9E2D3',
  },
  categorybadgeActive: {
    backgroundColor: '#410007',
  },
  categorytxt: {
    color: '#696458',
    fontSize: 12,
    fontWeight: '600',
  },
  categorytxt1: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },

  productcontainer: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-around',
    marginTop: 24,
    paddingHorizontal: 10
  },
  productitem: {
    width: 165,
    backgroundColor: '#FFF',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EFEBE4',
  },
  productimgcontainer: {
    position: 'relative',
    width: '100%',
    height: 161,
    backgroundColor: '#F7F7F7',
  },
  piimg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  itemstatus: {
    position: 'absolute',
    top: 10,
    right: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 14,
    backgroundColor: '#DCFCE7',
  },
  itemstxt: {
    fontSize: 10,
    fontWeight: '700',
    color: '#166534'
  },
  productitemdetial: {
    padding: 14,
    // paddingBottom:10
    // marginBottom:10
  },
  productiname: {
    color: '#635E53B2',
    fontSize: 12,
    fontWeight: '600'
  },
  piname: {
    color: '#410007',
    fontSize: 16,
    fontWeight: '400',
    marginTop: 5
  },
  piprice: {
    color: '#735C00',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 6
  },
  productcontainer1: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-around',
    marginTop: 24,
    paddingHorizontal: 10,
    marginBottom: 20
  },
  itemstatus2: {
    position: 'absolute',
    top: 10,
    right: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 14,
    backgroundColor: '#FEF3C7',
  },
  itemstxt2: {
    fontSize: 10,
    fontWeight: '700',
    color: '#92400E'
  },
  itemstatus4: {
    position: 'absolute',
    top: 10,
    right: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 14,
    backgroundColor: '#FEE2E2',
  },
  itemstxt4: {
    fontSize: 10,
    fontWeight: '700',
    color: '#991B1B'
  },
  additems: {
    backgroundColor: '#410007',
    position: 'absolute',
    bottom: 15,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },

})