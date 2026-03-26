import {StyleSheet,Text, View } from 'react-native';

export default function Pagina() {
  return (
    <View style={styles.bloco}>
      <Text style={styles.texto}>pronto amem</Text>
    </View>
  );
}

const styles =StyleSheet.create({
  bloco:{
  },
  texto:{
    color: 'blue',
    borderColor: 'red',
    borderWidth: 1,
    borderRadius: 30,
    padding: 5,

  },

});