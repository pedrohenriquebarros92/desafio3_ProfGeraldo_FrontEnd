// Configura o React Navigation para trocar de telas

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./screens/HomeScreen";
import CreateScreen from "./screens/CreateScreen";
import EditScreen from "./screens/EditScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} 
         options={{ title: 'Lista de Itens' }}
          />

        <Stack.Screen name="Create" component={CreateScreen} 
          options={{ title: 'Criar Novo Item' }}
          />

        <Stack.Screen name="Edit" component={EditScreen} 
        options={{ title: 'Editar Item' }}
        />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}
