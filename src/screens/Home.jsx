import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import Octicons from '@expo/vector-icons/Octicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Entypo from '@expo/vector-icons/Entypo';
import React from 'react'

const Home = () => {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.headercontainer}>
        <Octicons name="three-bars" size={24} color="#fff" />
        <Text style={styles.headerlogotxt}>MAMFE</Text>
        <View style={styles.headeritems}>
          <MaterialIcons name="notifications-none" size={24} color="#fff" />
          <Image source={require('../../assets/images/userimg.jpg')} style={styles.imguser} />
        </View>
      </View>
      <View style={styles.maincontainer}>
        <Text style={styles.maintxt1}>WELCOME BACK</Text>
        <Text style={styles.maintxt2}>Maison Luxe</Text>
        <View style={styles.targetsalescontainer}>
          <View>
            <View style={styles.targetimgcontainer}>
              <Image source={require('../../assets/images/targetsellicon.png')} style={styles.targetimg} />
            </View>
            <Text style={styles.targettxt}>TARGET SALES</Text>
            <Text style={styles.targettxt1}>24</Text>
            <Text style={styles.targettxt2}>/40 Units Sold</Text>
          </View>
          <Text style={styles.targettxt3}>+12.4% vs last mon</Text>
        </View>
        <View style={styles.targetrevenucontainer}>
          <View>
            <View style={styles.targetrevenueimgcontainer}>
              <Image source={require('../../assets/images/Revenuegimg.png')} style={styles.targetrimg} />
            </View>
            <Text style={styles.targetrtxt}>REVENUE GENERATED</Text>
            <Text style={styles.targetrtxt1}>₦1.4 M</Text>
            <Text style={styles.targetrtxt2}>+120 orders this week</Text>
          </View>
          <Text style={styles.targetrtxt3}>+5.2% vs last mon</Text>
        </View>
        <View style={styles.weeklysalescontainermain}>
          <View style={styles.weeklysalescontainer}>
            <Text style={{ color: '#410007', fontSize: 16, fontWeight: '400' }}>Weekly Sales</Text>
            <Entypo name="dots-three-vertical" size={24} color="#635E53" />
          </View>
          <Image source={require('../../assets/images/chartimg.png')} style={styles.chartimg} />
        </View>
        <View style={styles.recentorderscontainer}>
          <View style={styles.recentorderheadercontainer}>
            <Text style={styles.recenthtxt1}>Recent Orders</Text>
            <Text style={styles.recenthtxt2}>VIEW ALL</Text>
          </View>
          <View style={styles.recentorderitemcontainer}>
            <View style={styles.recentorderimgcontainer}>
              <Image source={require('../../assets/images/leatherbagimg.jpg')} style={styles.leatherbag} />
              <View>
                <Text style={styles.itemname1}>Leather</Text>
                <Text style={styles.itemname1}>Weekend Bag</Text>
                <Text style={styles.itemname2}>Order #00251 • 2</Text>
                <Text style={styles.itemname2}>hours ago</Text>
              </View>
            </View>
            <View>
              <Text style={styles.itemprice}>₦42,000</Text>
              <Text style={styles.itemstatus}> PENDING</Text>
            </View>
          </View>
          <View style={{ borderWidth: 0.5, borderColor: '#ccc', marginTop: 20 }}></View>
          <View style={styles.recentorderitemcontainer}>
            <View style={styles.recentorderimgcontainer}>
              <Image source={require('../../assets/images/watchimg.jpg')} style={styles.leatherbag} />
              <View>
                <Text style={styles.itemname1}>Classic Chrono</Text>
                <Text style={styles.itemname1}>Watch</Text>
                <Text style={styles.itemname2}>Order #00250 • 5</Text>
                <Text style={styles.itemname2}>hours ago</Text>
              </View>
            </View>
            <View>
              <Text style={styles.itemprice}>₦85,500</Text>
              <Text style={styles.itemstatus1}> SHIPPED</Text>
            </View>
          </View>
          <View style={{ borderWidth: 0.5, borderColor: '#ccc', marginTop: 20 }}></View>

          <View style={styles.recentorderitemcontainer}>
            <View style={styles.recentorderimgcontainer}>
              <Image source={require('../../assets/images/headphoneimg.jpg')} style={styles.leatherbag} />
              <View>
                <Text style={styles.itemname1}>Noise-Cancel</Text>
                <Text style={styles.itemname1}>Headphones</Text>
                <Text style={styles.itemname2}>Order #00249 • 1</Text>
                <Text style={styles.itemname2}>day ago</Text>
              </View>
            </View>
            <View>
              <Text style={styles.itemprice}>₦68,000</Text>
              <Text style={styles.itemstatus2}> DELEVERED</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}

export default Home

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
  maincontainer: {
    paddingHorizontal: 20,
    marginTop: 20
  },
  maintxt1: {
    color: '#410007',
    fontSize: 12,
    fontWeight: '600'
  },
  maintxt2: {
    color: '#630D16',
    fontSize: 24,
    fontWeight: '600',
    marginTop: 5
  },
  targetsalescontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderColor: '#E9E2D3',
    padding: 20,
    marginTop: 20
  },
  targetimgcontainer: {
    backgroundColor: '#FFE088',
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  targetimg: {
    height: 20,
    width: 20
  },
  targettxt: {
    color: '#696458',
    fontSize: 16,
    fontWeight: '400',
    marginTop: 7
  },
  targettxt1: {
    color: '#410007',
    fontSize: 16,
    fontWeight: '400',
    marginTop: 5
  },
  targettxt2: {
    color: '#635E53',
    fontSize: 14,
    fontWeight: '400',
    marginTop: 5
  },
  targettxt3: {
    color: '#735C00',
    fontSize: 16,
    fontWeight: '400'
  },
  targetrevenucontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderColor: '#E9E2D3',
    padding: 20,
    marginTop: 20
  },
  targetrevenueimgcontainer: {
    backgroundColor: '#FFDAD8',
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  targetrimg: {
    height: 10,
    width: 20
  },
  targetrtxt: {
    color: '#696458',
    fontSize: 16,
    fontWeight: '400',
    marginTop: 7
  },
  targetrtxt1: {
    color: '#410007',
    fontSize: 16,
    fontWeight: '400',
    marginTop: 5
  },
  targetrtxt2: {
    color: '#635E53',
    fontSize: 14,
    fontWeight: '400',
    marginTop: 5
  },
  targetrtxt3: {
    color: '#BA1A1A',
    fontSize: 16,
    fontWeight: '400',
  },
  weeklysalescontainer: {
    // backgroundColor: '#ffffff',
    // marginTop: 20,
    // borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  recentorderscontainer: {
    marginTop: 20,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 32,
    marginBottom: 20
  },
  recentorderheadercontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  recenthtxt1: {
    color: '#410007',
    fontSize: 16,
    fontWeight: '400'
  },
  recenthtxt2: {
    color: '#735C00',
    fontSize: 16,
    fontWeight: '400'
  },


  recentorderitemcontainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
    // alignItems:'center'
  },
  leatherbag: {
    height: 48,
    width: 48
  },
  recentorderimgcontainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',

  },
  itemname1: {
    color: '#410007',
    fontSize: 16,
    fontWeight: '400'
  },
  itemname2: {
    color: '#635E53',
    fontSize: 12,
    fontWeight: '400'
  },
  itemprice: {
    color: '#410007',
    fontSize: 16,
    fontWeight: '400'
  },
  itemstatus: {
    color: '#735C00',
    backgroundColor: '#CBA72F33',
    fontSize: 12,
    fontWeight: '600',
    padding: 8,
    borderRadius: 9,
    marginTop: 10
  },

  leatherbag: {
    height: 48,
    width: 48
  },
  recentorderitemcontainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20
    // alignItems:'center'
  },
  recentorderimgcontainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center'
  },
  itemname1: {
    color: '#410007',
    fontSize: 16,
    fontWeight: '400'
  },
  itemname2: {
    color: '#635E53',
    fontSize: 12,
    fontWeight: '400'
  },
  itemprice: {
    color: '#410007',
    fontSize: 16,
    fontWeight: '400'
  },
  itemstatus: {
    color: '#735C00',
    backgroundColor: '#CBA72F33',
    fontSize: 12,
    fontWeight: '600',
    padding: 8,
    borderRadius: 9,
    marginTop: 10
  },
  itemstatus1: {
    color: '#630D16',
    backgroundColor: '#630D161A',
    fontSize: 12,
    fontWeight: '600',
    padding: 8,
    borderRadius: 9,
    marginTop: 10
  },
  itemstatus2: {
    color: '#166534',
    backgroundColor: '#DCFCE7',
    fontSize: 12,
    fontWeight: '600',
    padding: 8,
    borderRadius: 9,
    marginTop: 10
  },
  weeklysalescontainermain: {
    backgroundColor: '#ffffff',
    marginTop: 20,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 20,
    overflow: 'hidden'
  },
  chartimg: {
    height: 200,
    marginHorizontal: 10,
    marginVertical: 10,
    resizeMode: 'contain'
    // width: 100,
    // overflow: 'hidden'
  }

})