import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { auth } from '../database/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';


function RegistroScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    const registrarUsuario = () => {
        createUserWithEmailAndPassword(auth, email, senha)
        .then(() => {
            console.log("Conta Criada com Sucesso");
            Alert.alert("Sucesso", "Sua conta foi criada!");
            navigation.navigate('Login');
        }).catch(erro => {
            console.error("Erro ao enviar o dado no firebase", erro);
            Alert.alert("Erro", "Não foi possível criar a conta.");
        })
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.titulo}>Cadastro de Usuário</Text>
                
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

                <TouchableOpacity style={styles.botao} onPress={registrarUsuario}>
                    <Text style={styles.textoBotao}>CADASTRAR</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={styles.botaoVoltar} 
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.textoVoltar}>Já tenho uma conta</Text>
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
        backgroundColor: '#F5F7FA',
    },
    card: {
        backgroundColor: '#FFF',
        padding: 30,
        borderRadius: 30, // Arredondado igual aos outros
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 25,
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
    botao: {
        backgroundColor: '#28a745', // Verde para diferenciar do login
        height: 55,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },
    textoBotao: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    botaoVoltar: {
        marginTop: 20,
        alignItems: 'center',
    },
    textoVoltar: {
        color: '#666',
        fontSize: 14,
    }
});

export default RegistroScreen;