import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image source={require('../../assets/logo Rabelo.png')} style={styles.logo} />
      <Text style={styles.titulo}>Loja da família Rabelo</Text>

      <Pressable style={styles.botao} onPress={() => navigation.navigate('Produtos')}>
        <Text style={styles.txtBotao}>VER OS NOSSOS PRODUTOS</Text>
      </Pressable>

      <Pressable style={[styles.botao, { backgroundColor: '#333' }]} onPress={() => navigation.navigate('Contato')}>
        <Text style={styles.txtBotao}>CONTATO DA LOJA</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, 
    backgroundColor: '#FFF', 
    alignItems: 'center', 
    justifyContent: 'center' },

  logo: { width: 200, 
    height: 200, 
    marginBottom: 10, },

  titulo: { fontSize: 26, 
    fontWeight: 'bold', 
    color: '#2ECC71', 
    marginBottom: 40 },

  botao: { backgroundColor: '#2ECC71', 
    padding: 15, 
    width: '80%', 
    marginBottom: 15, 
    alignItems: 'center', 
    borderRadius: 10 },

  txtBotao: { color: '#FFF', 
    fontWeight: 'bold', 
    fontSize: 16 }
});