import react from "react"
import {View,Text} from "react-native"
import { NavigationContainer } from "@react-navigation/native"
import { NavigationContext } from "@react-navigation/native"
import {createNativeStackNavigator} from "@react-navigation/native-stack"

import Home from "./Screens/Home"
import Profile from "./Screens/Profile"
import React from './node_modules/react-native-screens/src/TransitionProgressContext';

const StackNavigator= createNativeStackNavigator()
const App = () =>{
  return(
    <NavigationContainer>
    <StackNavigator.Navigator initialRouteName="Profile">
      <StackNavigator.Screen name="Home" component={Home} options={{title:"Dashboard"}}/>
      <StackNavigator.Screen name="Profile" component={Profile} options={{title:"User setting"}}/>
    </StackNavigator.Navigator>

    </NavigationContainer>
  )
}

export default App