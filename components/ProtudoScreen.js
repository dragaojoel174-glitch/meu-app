import React, { useState, useEffect } from "react";
import { View, TextInput, Button, FlatList, Text, StyleSheet, TouchableOpacity } from "react-native";
import { db } from "../database/firebase";
import { addDoc, collection, getDocs, doc, deleteDoc, updateDoc } from "firebase/firestore";

function ProdutoScreen() {
    const [nome, setNome] = useState('');
    const [preco, setPreco] = useState('');
    const [produtos, setProdutos] = useState([]); 
    const [editarId, setEditarId] = useState(null);

    useEffect(()=> {
        listarProdutos();
    }, []);

    const salvarProdutos = async () => {
        if (editarId) {
            await updateDoc(doc(db, 'produtos', editarId), {nome, preco: Number(preco)});
            setEditarId(null);
        } else {
            await addDoc(collection(db, 'produtos'), {nome, preco: Number(preco)});
        }
        setNome('');
        setPreco('');
        listarProdutos();
    }

    const listarProdutos = async () => {
        const dadosDosProdutos = await getDocs(collection(db, 'produtos'));
        const listaProdutos = dadosDosProdutos.docs.map(doc => ({id: doc.id, ...doc.data()}));
        setProdutos(listaProdutos);
    }

    const editarProduto = (produto) => {
        setNome(produto.nome);
        setPreco(produto.preco.toString());
        setEditarId(produto.id);
    }

    const deletarProduto = async (id) => {
        await deleteDoc(doc(db, 'produtos', id));
        listarProdutos();
    }

    return (
        <View style={styles.container}>
            {/* Inputs Arredondados */}
            <TextInput 
                placeholder="Nome do Produto"
                value={nome}
                onChangeText={setNome}
                style={styles.input}
            />

            <TextInput
                placeholder="Preço"
                value={preco}
                onChangeText={setPreco}
                keyboardType="numeric"
                style={styles.input}
            />

            {/* Botão Principal */}
            <View style={styles.botaoPrincipal}>
                <Button
                    title={editarId ? "Atualizar Produto": "Adicionar Produto"}
                    onPress={salvarProdutos}
                    color="#007BFF"
                />
            </View>

            <FlatList
                data={produtos}
                keyExtractor={(item) => item.id}
                renderItem={({item}) => (
                    <View style={styles.card}>
                        <View>
                            <Text style={styles.nomeProduto}>{item.nome}</Text>
                            <Text style={styles.precoProduto}>R$ {item.preco}</Text>
                        </View>
                        
                        <View style={styles.acoes}>
                            <Button title="Editar" onPress={() => editarProduto(item)} color="#28a745" />
                            <View style={{width: 10}} /> 
                            <Button title="Excluir" onPress={() => deletarProduto(item.id)} color="#dc3545" />
                        </View>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        flex: 1,
        backgroundColor: '#fff'
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 15, // Deixa arredondado
        padding: 12,
        marginBottom: 10,
        backgroundColor: '#f9f9f9'
    },
    botaoPrincipal: {
        marginBottom: 20,
        borderRadius: 15,
        overflow: 'hidden' // Necessário para o Button respeitar o arredondamento no Android
    },
    card: {
        padding: 15,
        backgroundColor: '#f1f1f1',
        borderRadius: 20, // Card arredondado
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    nomeProduto: {
        fontSize: 16,
        fontWeight: 'bold'
    },
    precoProduto: {
        color: '#28a745',
        fontWeight: 'bold'
    },
    acoes: {
        flexDirection: 'row'
    }
});

export default ProdutoScreen;