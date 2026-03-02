import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Counter from '../screens/Counter';
import ExampleEvent from '../screens/ExampleEvent';
import HomeScreen from '../screens/HomeScreen';
import AboutMe from '../screens/AboutMe';
import FoodFav from '../screens/FoodFav';
import MoviesFav from '../screens/MoviesFav';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName='HomeScreen'>
      <Stack.Screen 
        name='HomeScreen' 
        component={HomeScreen} 
        options={{ title: 'Inicio'}} 
      />

      <Stack.Screen 
        name='Counter'
        component={Counter}
        options={{ title: 'Contador'}} 
      />
      
      <Stack.Screen 
        name='ExampleEvent'
        component={ExampleEvent}
        options={{ title: 'Ejemplo de Evento'}} 
      />

      <Stack.Screen 
        name='AboutMe'
        component={AboutMe}
        options={{ title: 'Sobre mí'}} 
      />

      <Stack.Screen 
        name='FoodFav'
        component={FoodFav}
        options={{ title: 'Comidas favoritas'}} 
      />

      <Stack.Screen 
        name='MoviesFav'
        component={MoviesFav}
        options={{ title: 'Películas favoritas'}} 
      />
    </Stack.Navigator>
  );
}