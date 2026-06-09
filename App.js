import React, { useState } from 'react';
import { View, TextInput, Button, FlatList, Text, StyleSheet } from 'react-native';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { store } from './store';
import { addItem, removeItem, clearCart } from './cartSlice';

// Componente da Tela
const CartScreen = () => {
  const [productName, setProductName] = useState('');
  
  // Lendo os produtos salvos no Redux
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const handleAddItem = () => {
    if (productName.trim() !== '') {
      dispatch(addItem(productName)); // Dispara a ação addItem
      setProductName(''); // Limpa o input
    }
  };

  return (
    <View style={styles.container}>
      {/* TextInput para digitar o nome do produto */}
      <TextInput
        style={styles.input}
        placeholder="Digite o nome do produto..."
        value={productName}
        onChangeText={setProductName}
      />

      {/* Botão "Adicionar" */}
      <Button title="Adicionar" onPress={handleAddItem} />

      {/* Botão global "Limpar Tudo" */}
      <View style={styles.clearButton}>
        <Button title="Limpar Tudo" color="red" onPress={() => dispatch(clearCart())} />
      </View>

      {/* FlatList exibindo os produtos */}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.itemText}>{item.name}</Text>
            
            {/* Botão "Remover" dentro da renderização de cada item */}
            <Button 
              title="Remover" 
              onPress={() => dispatch(removeItem(item.id))} // Dispara a ação passando o ID clicado
            />
          </View>
        )}
      />
    </View>
  );
};

// Componente Principal envolvendo a aplicação com o Provider
export default function App() {
  return (
    <Provider store={store}>
      <CartScreen />
    </Provider>
  );
}

// Estilos básicos para organizar a tela
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  clearButton: {
    marginTop: 10,
    marginBottom: 20,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  itemText: {
    fontSize: 16,
  }
});