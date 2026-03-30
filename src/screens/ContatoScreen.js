import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ContatoScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>CONTATOs e LOCALIZAÇÃO</Text>
        <Text style={styles.txt}>WhatsApp: 19 98977-3276</Text>
         <Text style={styles.txt}>Telefone: 19 84726-4429</Text>
        <Text style={styles.txt}>Avenida da Amizade, Sumaré-Sp</Text>
         <Text style={styles.txt}>CNPJ: 77.539.800/0001-00</Text>
        <View style={styles.linha} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, 
    backgroundColor: '#F5F5F5', 
    justifyContent: 'center', 
    alignItems: 'center' },

  card: { width: '85%', 
    padding: 25, 
    borderRadius: 20, 
    backgroundColor: '#FFF', 
    elevation: 10, 
    borderLeftWidth: 8, 
    borderLeftColor: '#2ECC71' },

  titulo: { fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    color: '#2ECC71' },

  txt: { fontSize: 16, 
    marginBottom: 15, 
    color: '#444' },

  linha: { height: 1, 
    backgroundColor: '#EEE', 
    marginVertical: 10 },

  cnpj: { fontSize: 12, 
    color: '#999', 
    textAlign: 'center' }
});