import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { DetailsScreen, ExploreScreen, SavedScreen, TodayScreen } from '../screens'
import { Apod } from '../types'
import TabBar from '../components/TabBar'

export type RootStack = {
    Tabs: undefined;
    Details: { item: Apod };
}


const Stack = createNativeStackNavigator<RootStack>()
const Tab = createBottomTabNavigator()


const Tabs = () => {
    return (
        <Tab.Navigator tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false }}>
            <Tab.Screen name="Today" component={TodayScreen} />
            <Tab.Screen name="Explore" component={ExploreScreen} />
            <Tab.Screen name="Saved" component={SavedScreen} />
        </Tab.Navigator>
    )
}

const Navigation = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Tabs" component={Tabs} />
                <Stack.Screen name="Details" component={DetailsScreen} options={{ presentation: 'transparentModal', animation: 'slide_from_bottom' }} />
            </Stack.Navigator>
    </NavigationContainer>
    )
}

export default Navigation
