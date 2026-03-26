import {StyleSheet,Text,View } from 'react-native';

export default function Pagina20 (){
  return(
    <View style={styles.cont}>
        <Text style={styles.tete}>oi como vai</Text>

    </View>
  );
}

const styles=StyleSheet.create({
    cont:{},
    tete:{
        color: 'green',
        borderColor: 'red',
        borderWidth: 5,
        borderRadius: 20,
        padding: 5, 
    },

});