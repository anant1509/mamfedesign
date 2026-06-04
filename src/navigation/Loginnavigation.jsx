import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import Splash from '../screens/Splash';
import Main from '../screens/Main';
import Role from '../screens/Role';
import Login from '../screens/Login';
import Registercustomer from '../screens/Registercustomer'
import Registerbusiness from '../screens/Registerbusiness'
import Registerbankdetail from '../screens/Registerbankdetail'
import Registermain from '../screens/Registermain';
import Tabbarnavigation from '../navigation/Tabbarnavigation'

const Loginnavigation = () => {
    const Stack = createStackNavigator();
    return (
        <Stack.Navigator initialRouteName='Splash' screenOptions={{ headerShown: false }}>
            <Stack.Screen name='Splash' component={Splash} />
            <Stack.Screen name='Main' component={Main} />
            <Stack.Screen name='Role' component={Role} />
            <Stack.Screen name='Login' component={Login} />
            <Stack.Screen name='Registercustomer' component={Registercustomer} />
            <Stack.Screen name='Registerbusiness' component={Registerbusiness} />
            <Stack.Screen name='Registerbankdetail' component={Registerbankdetail} />
            <Stack.Screen name='Registermain' component={Registermain} />
            <Stack.Screen name='Tabbarnavigation' component={Tabbarnavigation} />
        </Stack.Navigator>
    )
}

export default Loginnavigation

const styles = StyleSheet.create({})