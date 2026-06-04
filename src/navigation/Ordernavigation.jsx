import { StyleSheet, Text, View } from 'react-native'
import { createStackNavigator } from '@react-navigation/stack'
import Orders from '../screens/Orders'
import React from 'react'
import Orderdetails from '../screens/Orderdetails'

const Ordernavigation = () => {
    const Stack = createStackNavigator();

    return (
        <Stack.Navigator initialRouteName='OrdersList' screenOptions={{ headerShown: false }}>
            <Stack.Screen name='OrdersList' component={Orders} />
            <Stack.Screen name='Ordersdetail' component={Orderdetails} />

        </Stack.Navigator>
    )
} 

export default Ordernavigation

const styles = StyleSheet.create({})