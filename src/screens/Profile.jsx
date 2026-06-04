import { StyleSheet, Text, View } from 'react-native'
import { ScrollView, TouchableOpacity, Image } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { useNavigation } from '@react-navigation/native';
import React from 'react'
// import { SafeAreaView } from 'react-native-safe-area-context';

const Profile = () => {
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
      <View style={styles.profilemaincontainer}>
        <View style={styles.profileimgcontainer}>
          <Text style={styles.uname}>ML</Text>
        </View>
        <Text style={styles.profilename}>Maison Luxe</Text>
        <Text style={styles.location}>LAGOS, NIGERIA • SINCE 2021</Text>
        <TouchableOpacity style={styles.editprofilebtn}>
          <Text style={styles.edittxt} >EDIT SHOP PROFILE</Text>
        </TouchableOpacity>
        <View style={styles.profilemainreviewcontainer}>
          <View style={styles.profilereviewcontainer}>
            <Text style={styles.profileorders}>48</Text>
            <Text style={styles.profileorderhead}>ORDERS</Text>
          </View>
          <View style={styles.profilereviewcontainer}>
            <Text style={styles.profileorders}>1.2k</Text>
            <Text style={styles.profileorderhead}>FOLLOWERS</Text>
          </View>
          <View style={styles.profilereviewcontainer}>
            <Text style={styles.profileorders}>4.9</Text>
            <Text style={styles.profileorderhead}>Rating</Text>
          </View>
        </View>
      </View>
      <View style={{ marginTop: 70, marginHorizontal: 25 }}>
        <Text style={styles.shopname}>SHOP</Text>
      </View>
      <View style={styles.shopeditprofilecontainer}>
        <TouchableOpacity style={styles.editprofilecontainer}>
          <View style={styles.editpinfo}>
            <MaterialIcons name="storefront" size={28} color="#410007" />
            <View>
              <Text style={styles.editinfotxt}>Edit Profile</Text>
              <Text style={styles.editinfotxt1}>Manage name,bio and banner</Text>
            </View>
          </View>
          <View>
            <Ionicons name="chevron-forward" size={24} color="#DCC0BF" />
          </View>
        </TouchableOpacity>
        <View style={{ borderWidth: 0.5, marginVertical: 20, borderColor: '#ccc' }}></View>
        <TouchableOpacity style={styles.editprofilecontainer}>
          <View style={styles.editpinfo}>
            <Ionicons name="laptop-outline" size={24} color="#410007" />
            <View>
              <Text style={styles.editinfotxt}>Device & Alerts</Text>
              <Text style={styles.editinfotxt1}>Connected store hardware</Text>
            </View>
          </View>
          <View>
            <Ionicons name="chevron-forward" size={24} color="#DCC0BF" />
          </View>
        </TouchableOpacity>
      </View>

      <View style={{ marginTop: 20, marginHorizontal: 25 }}>
        <Text style={styles.shopname}>FINANCE</Text>
      </View>
      <View style={styles.shopeditprofilecontainer}>
        <TouchableOpacity style={styles.editprofilecontainer}>
          <View style={styles.editpinfo}>
            <MaterialCommunityIcons name="bank-outline" size={28} color="#410007" />
            <View>
              <Text style={styles.editinfotxt}>Bank & Payout</Text>
              <Text style={styles.editinfotxt1}>Ends in **** 2021</Text>
            </View>
          </View>
          <View>
            <Ionicons name="chevron-forward" size={24} color="#DCC0BF" />
          </View>
        </TouchableOpacity>
        <View style={{ borderWidth: 0.5, marginVertical: 20, borderColor: '#ccc' }}></View>
        <TouchableOpacity style={styles.editprofilecontainer}>
          <View style={styles.editpinfo}>
            <FontAwesome6 name="file-invoice" size={24} color="#410007" />
            <View>
              <Text style={styles.editinfotxt}>Transactions</Text>
              <Text style={styles.editinfotxt1}>View all withdrawal history</Text>
            </View>
          </View>
          <View>
            <Ionicons name="chevron-forward" size={24} color="#DCC0BF" />
          </View>
        </TouchableOpacity>
      </View>

      <View style={{ marginTop: 20, marginHorizontal: 25 }}>
        <Text style={styles.shopname}>ACCOUNT</Text>
      </View>
      <View style={styles.shopeditprofilecontainer}>
        <TouchableOpacity style={styles.editprofilecontainer}>
          <View style={styles.editpinfo}>
            <MaterialCommunityIcons name="tag-heart-outline" size={24} color="#410007" />
            <View>
              <Text style={styles.editinfotxt}>Benifits</Text>
              <Text style={styles.editinfotxt1}>Tiered merchant rewards</Text>
            </View>
          </View>
          <View>
            <Ionicons name="chevron-forward" size={24} color="#DCC0BF" />
          </View>
        </TouchableOpacity>
        <View style={{ borderWidth: 0.5, marginVertical: 20, borderColor: '#ccc' }}></View>
        <TouchableOpacity style={styles.editprofilecontainer}>
          <View style={styles.editpinfo}>
            <MaterialIcons name="notifications-active" size={24} color="#410007" />
            <View>
              <Text style={styles.editinfotxt}>Notifications</Text>
              <Text style={styles.editinfotxt1}>Customer orders, payments, alerts</Text>
            </View>
          </View>
          <View>
            <Ionicons name="chevron-forward" size={24} color="#DCC0BF" />
          </View>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.logoutbtn} onPress={() => { navigation.navigate('Role') }}>
        <Ionicons name="log-out-outline" size={24} color="#BA1A1A" />
        <Text style={styles.logoutbtntxt}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView >

  )
}

export default Profile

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
  profilemaincontainer: {
    backgroundColor: '#410007',
    paddingTop: 48,
    paddingHorizontal: 20,
    paddingBottom: 90,
    justifyContent: 'center',
    alignItems: 'center'
  },
  profileimgcontainer: {
    height: 96,
    width: 96,
    borderRadius: 48,
    borderWidth: 2,
    borderColor: '#FFFFFF01',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFE088'
  },
  uname: {
    color: '#410007',
    fontSize: 32,
    fontWeight: '600'
  },
  profilename: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '600',
    marginTop: 10,
  },
  location: {
    color: '#FFDAD8CC',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 5,
  },
  editprofilebtn: {
    marginTop: 15,
    borderWidth: 1,
    borderColor: '#FFDAD84D',
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 20
  },
  edittxt: {
    color: '#FFDAD8',
    fontSize: 12,
    fontWeight: '600'
  },
  profilemainreviewcontainer: {
    flexDirection: 'row',
    gap: 30,
    position: 'absolute',
    bottom: -45,
  },
  profilereviewcontainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    gap: 10
  },
  profileorders: {
    color: '#410007',
    fontSize: 24,
    fontWeight: '600'
  },
  profileorderhead: {
    color: '#635E53',
    fontSize: 12,
    fontWeight: '600'
  },
  shopname: {
    color: '#410007',
    fontSize: 12,
    fontWeight: '600'
  },
  shopeditprofilecontainer: {
    backgroundColor: '#fff',
    borderWidth: 1,
    marginHorizontal: 20,
    // paddingHorizontal: 24,
    paddingVertical: 20,
    borderRadius: 15,
    marginVertical: 20,
    borderColor: '#F0EDED'
  },
  editprofilecontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 24
  },
  editpinfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  editinfotxt: {
    color: '#1B1C1C',
    fontSize: 16,
    fontWeight: '400'
  },
  editinfotxt1: {
    color: '#635E53',
    fontSize: 14,
    fontWeight: '400'
  },
  logoutbtn: {
    marginTop: 10,
    marginHorizontal: 25,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#BA1A1A33',
    marginBottom: 30,
    borderRadius: 12
  },
  logoutbtntxt: {
    color: '#BA1A1A',
    fontSize: 16,
    fontWeight: '400'
  }

})