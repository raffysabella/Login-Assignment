import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import Login from "./src/screens/Login";
import Home from "./src/screens/Home";

const Stack = createNativeStackNavigator();


export default function App() {
  return (
     <NavigationContainer>
            {/* <StatusBar style="auto" /> */}
            <Stack.Navigator initialRouteName="Login">
                <Stack.Screen name="Login" component={Login} options={{ headerShown: false }}  />
                <Stack.Screen name="Home" component={Home} options={{ title: "Home Dashboard" }}/>
            </Stack.Navigator>
        </NavigationContainer>
  );
}
