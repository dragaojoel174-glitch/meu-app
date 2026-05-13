import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../database/firebase';

function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    const conectarConta = () => {
        signInWithEmailAndPassword(auth, email, senha)
            .then(() => {
                navigation.navigate('Home');
            })
            .catch(erro => {
                console.error("Erro ao realizar o login " + erro.message);
                Alert.alert("Erro de Login", "Verifique suas credenciais.");
            });
    }

    return (
        <View style={styles.container}>
            {/* Card de Login Arredondado */}
            <View style={styles.card}>
                <Text style={styles.titulo}>Login</Text>

                <TextInput 
                    style={styles.input}
                    placeholder="E-mail" 
                    onChangeText={setEmail} 
                    value={email}
                    placeholderTextColor="#999"
                />

                <TextInput 
                    style={styles.input}
                    placeholder="Senha" 
                    secureTextEntry
                    onChangeText={setSenha} 
                    value={senha}
                    placeholderTextColor="#999"
                />

                {/* Botão Entrar Arredondado */}
                <TouchableOpacity style={styles.botaoEntrar} onPress={conectarConta}>
                    <Text style={styles.textoBotao}>ENTRAR</Text>
                </TouchableOpacity>

                {/* Link para Registro */}
                <TouchableOpacity 
                    style={styles.botaoRegistro} 
                    onPress={() => navigation.navigate('Registro')}
                >
                    <Text style={styles.textoRegistro}>Não tem conta? Cadastre-se</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#F5F7FA', // Fundo leve para destacar o card
    },
    card: {
        backgroundColor: '#FFF',
        padding: 30,
        borderRadius: 30, // Bem arredondado
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
        color: '#333',
    },
    input: {
        backgroundColor: '#F0F2F5',
        height: 55,
        borderRadius: 15, // Inputs arredondados
        paddingHorizontal: 20,
        marginBottom: 15,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#E1E4E8',
    },
    botaoEntrar: {
        backgroundColor: '#007BFF',
        height: 55,
        borderRadius: 15, // Botão arredondado
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        shadowColor: "#007BFF",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 8,
    },
    textoBotao: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    botaoRegistro: {
        marginTop: 20,
        alignItems: 'center',
    },
    textoRegistro: {
        color: '#007BFF',
        fontSize: 15,
        fontWeight: '600',
    },
});

export default LoginScreen;