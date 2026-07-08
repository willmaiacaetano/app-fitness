import React from 'react';

import { View, Text, StyleSheet } from 'react-native';

export default function Home(){

    return(

        <View style={styles.container}>

            <Text style={styles.titulo}>
                💪 Treinos
            </Text>

            <Text style={styles.texto}>
                Bem-vindo ao aplicativo.
            </Text>

        </View>

    );

}

const styles = StyleSheet.create({

container:{
flex:1,
justifyContent:'center',
alignItems:'center',
backgroundColor:'#F8FAFC'
},

titulo:{
fontSize:30,
fontWeight:'bold',
color:'#2563EB'
},

texto:{
fontSize:18,
marginTop:20
}

});