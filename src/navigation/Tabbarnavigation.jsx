import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Home from '../screens/Home'
import Ordernavigation from '../navigation/Ordernavigation'
import Products from '../screens/Products'
import Profile from '../screens/Profile'
import Octicons from '@expo/vector-icons/Octicons'
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Analyticsnavigation from '../navigation/Analyticsnavigation'

const Tabbarnavigation = () => {
  const Tab = createBottomTabNavigator()
  return (
    <Tab.Navigator initialRouteName='Home'
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 75,
          backgroundColor: '#FFFFFF',
          borderWidth: 1
        },
        tabBarItemStyle: {
          marginHorizontal: 5,
          marginVertical: 8,

        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 4
        },
        tabBarActiveTintColor: '#410007',
        tabBarInactiveTintColor: '#635E53',
        tabBarActiveBackgroundColor: '#E9E2D34D'

      }}>
      <Tab.Screen name='Home' component={Home}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Octicons name={focused ? "home-fill" : "home"} size={24} color={color} />
          )
        }}
      />
      <Tab.Screen name='Orders' component={Ordernavigation}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <SimpleLineIcons name="bag" size={24} color={color} />)
        }} />
      <Tab.Screen name='Products' component={Products}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialCommunityIcons name={focused ? "archive" : "archive-outline"} size={24} color={color} />)
        }}
      />
      <Tab.Screen name='Analytics' component={Analyticsnavigation}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? "bar-chart" : "bar-chart-outline"} size={24} color={color} />
          )
        }}
      />
      <Tab.Screen name='Profile' component={Profile}
        options={{
          tabBarIcon: ({ color, focused, size }) => (
            <MaterialIcons name={focused ? "person" : "person-outline"} size={24} color={color} />
          )
        }} />
    </Tab.Navigator>
  )
}

export default Tabbarnavigation

const styles = StyleSheet.create({})


