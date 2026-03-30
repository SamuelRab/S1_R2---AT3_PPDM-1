import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import ProdutosScreen from './src/screens/ProdutosScreen';
import ContatoScreen from './src/screens/ContatoScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ 
        headerStyle: { backgroundColor: '#2ECC71' },
      }}>
        
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Estilo Rabelo' }} />
        <Stack.Screen name="Produtos" component={ProdutosScreen} options={{ title: 'Nossa Loja' }} />
        <Stack.Screen name="Contato" component={ContatoScreen} options={{ title: 'Fale Conosco' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}