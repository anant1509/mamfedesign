import { StyleSheet, Text, View } from 'react-native'
import { createStackNavigator } from '@react-navigation/stack'
import React from 'react'
import Analytics from '../screens/Analytics'
import Analyticsdashboard from '../screens/Analyticsdashboard'

const Analyticsnavigation = () => {
    const Stack = createStackNavigator();

    return (
        <Stack.Navigator initialRouteName='Analytic' screenOptions={{ headerShown: false }}>
            <Stack.Screen name='Analytic' component={Analytics} />
            <Stack.Screen name='Analyticsdashboard' component={Analyticsdashboard} />

        </Stack.Navigator>
    )
}

export default Analyticsnavigation

const styles = StyleSheet.create({})