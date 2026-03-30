import React from 'react';
import { ScrollView, View, Text, Image, TextInput, Pressable, StyleSheet, Alert } from 'react-native';

export default function ProdutosScreen() {
  return (
    <ScrollView style={{ backgroundColor: '#F9F9F9' }}>
      <View style={{ padding: 15 }}>
        
        <View style={styles.card}>
          <Image source={{ uri: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTd-8D5JFkR-yUxYdu34ncI62HcpR_2OGiNgjMmqJNUmKWsPCOwEfnWUT7Ojucidl83U5ZFdTPnhP1P24Aw9i29SNB2yfsCU_TWTi9ci-0RdKs3IYj2vFb-4b58yZEM9yVI1mDmzdvgbG8&usqp=CAc' }} style={styles.foto} />

          <Text style={styles.nome}>Camisa Algodão dos bom</Text>

          <Text style={styles.preco}>R$ 89,90 | <Text style={styles.pix}>PIX: R$ 79,90</Text></Text>

          <Text style={styles.qtdLabel}>Quantidade:</Text>

          <TextInput style={styles.input} keyboardType="numeric" defaultValue="1" />

          <Pressable style={styles.add} onPress={() => Alert.alert('Rabelo', 'Camisa adicionada ao carrinho!')}>
            <Text style={styles.txtAdd}>ADICIONAR</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Image source={{ uri: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQFyYsd-VSvKiqdW_ns8hFzl-lTDlWIG4Zf8huDymNlxEFzOpo9xm00khLQDpwrJ86dWc5H9h34I5ujLcSoHDUoWaOwiYxk74QeHFSYGrCTBDo-CStR5Z4m36OV8hHogGWIjbmmx3I&usqp=CAc' }} style={styles.foto} />

          <Text style={styles.nome}>Calça Jeans </Text>

          <Text style={styles.preco}>R$ 149,90 | <Text style={styles.pix}>PIX: R$ 135,00</Text></Text>

          <Text style={styles.qtdLabel}>Quantidade: 9</Text>

          <TextInput style={styles.input} keyboardType="numeric" defaultValue="1" />
          <Pressable style={styles.add} onPress={() => Alert.alert('Rabelo', 'Calça adicionada ao carrinho!')}>
            <Text style={styles.txtAdd}>ADICIONAR</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWm2-VaDHVzhEISAhjeOUFlEANNiDwZnr0Jg&s' }} style={styles.foto} />

          <Text style={styles.nome}>Jaqueta Underground</Text>

          <Text style={styles.preco}>R$ 299,00 | <Text style={styles.pix}>PIX: R$ 279,90</Text></Text>

          <Text style={styles.qtdLabel}>Quantidade: 5</Text>

          <TextInput style={styles.input} keyboardType="numeric" defaultValue="1" />

          <Pressable style={styles.add} onPress={() => Alert.alert('Rabelo', 'Jaqueta adicionada ao carrinho!')}>
            <Text style={styles.txtAdd}>ADICIONAR</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCA70rfXn4eh3PsgQP9dd1m6wTkkTdwXLhdA&s' }} style={styles.foto} />

          <Text style={styles.nome}>Boné Rabelo </Text>

          <Text style={styles.preco}>R$ 59,90 | <Text style={styles.pix}>PIX: R$ 49,99</Text></Text>

          <Text style={styles.qtdLabel}>Quantidade: 7</Text>

          <TextInput style={styles.input} keyboardType="numeric" defaultValue="1" />

          <Pressable style={styles.add} onPress={() => Alert.alert('Rabelo', 'Boné adicionado ao carrinho!')}>
            <Text style={styles.txtAdd}>ADICIONAR</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMPrHutxEYZsE4wlznQtekB0ZDma2kWmYKaA&s' }} style={styles.foto} />

          <Text style={styles.nome}>Tênis</Text>

          <Text style={styles.preco}>R$ 219,00 | <Text style={styles.pix}>PIX: R$ 199,99</Text></Text>

          <Text style={styles.qtdLabel}>Quantidade: 4</Text>

          <TextInput style={styles.input} keyboardType="numeric" defaultValue="1" />

          <Pressable style={styles.add} onPress={() => Alert.alert('Rabelo', 'Tênis adicionado ao carrinho!')}>
            <Text style={styles.txtAdd}>ADICIONAR</Text>
          </Pressable>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFF', 
    padding: 15, 
    marginBottom: 25, 
    borderRadius: 15, 
    elevation: 5 },

  foto: { width: '100%', 
    height: 200, 
    borderRadius: 10, 
    marginBottom: 10 },

  nome: { fontSize: 20, 
    fontWeight: 'bold', 
    color: '#333' },

  preco: { fontSize: 16, 
    marginVertical: 5 },

  pix: { color: '#2ECC71', 
    fontWeight: 'bold' },

  qtdLabel: { fontSize: 14, 
    color: '#666', 
    marginTop: 5 },

  input: { borderBottomWidth: 2, 
    borderColor: '#2ECC71', 
    width: 60, marginBottom: 15, 
    textAlign: 'center', fontSize: 18 },

  add: { backgroundColor: '#2ECC71', 
    padding: 12, alignItems: 'center', 
    borderRadius: 8 },

  txtAdd: { color: '#FFF', 
  fontWeight: 'bold' }
});