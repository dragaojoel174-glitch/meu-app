import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Button } from 'react-native';
import { auth } from '../database/firebase';
import { signOut } from 'firebase/auth';
import ProdutoScreen from './ProtudoScreen';

function HomeScreen({ navigation }) {

    const sair = () => {
        signOut(auth)
            .then(() => navigation.navigate('Login'))
            .catch((error) => console.log("Erro ao sair:", error));
    };

    return (
        <View style={styles.container}>
            
            {/* Cabeçalho bem arredondado */}
            <View style={styles.header}>
                <Text style={styles.titulo}>Home ;D</Text>
                <TouchableOpacity style={styles.botaoSair} onPress={sair}>
                    <Text style={styles.textoSair}>Sair</Text>
                </TouchableOpacity>
            </View>

            
            <View style={styles.content}>
                <ProdutoScreen />
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#f9f9f9',
        padding: 20,
        borderRadius: 20, // Arredondado
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#eee',
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
    },
    botaoSair: {
        backgroundColor: '#007BFF',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 15, // Botão arredondado
    },
    textoSair: {
        color: '#fff',
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
        backgroundColor: '#fdfdfd',
        borderRadius: 25, // Container principal arredondado
        padding: 10,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
});

export default HomeScreen;