import React from 'react';
import { enableScreens } from 'react-native-screens';
enableScreens(false);

import { StyleSheet, Text, View } from 'react-native';
import Home from './screens/Home';
import Scan from './screens/Scan';
import Profile from './screens/Profile';
import Shop from './screens/Shop';
import Routine from './screens/Routine';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function App() {
  return(
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({route}) => ({
          headerShown: false,
           detachInactiveScreens: true, // ✅ boolean
          freezeOnBlur: false, 
          headerStyle: {backgroundColor: 'red'},
          tabBarIcon: ({color, size}) => {
            let iconName;
           
            if (route.name === 'Home') iconName = 'home-outline';
            else if (route.name === 'Profile') iconName = 'laptop-outline';
            else if (route.name === 'Scan') iconName = 'camera-outline';
            else if (route.name === 'Routine') iconName = 'repeat-outline';
            else if (route.name === 'Shop') iconName = 'cart-outline';
            return <Ionicons name={iconName} size={size} color={color}/>
          },
          tabBarActiveTintColor: 'black',
          tabBarInactiveTintColor: 'white',
          tabBarStyle: {
            backgroundColor: 'red'
          }
        })}>
          <Tab.Screen name='Home' component={Home} />
          <Tab.Screen name='Scan' component={Scan} />
          <Tab.Screen name='Profile' component={Profile} />
          <Tab.Screen name='Shop' component={Shop} />
          <Tab.Screen name='Routine' component={Routine} />
      </Tab.Navigator>
    </NavigationContainer>
  )
}