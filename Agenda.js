import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native';


export default function Home({ navigation }) {

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      <Text style={styles.logo}>
        🏋️ FITDAY TRAINER
      </Text>

      <Text style={styles.bemvindo}>
        Olá, 👋
      </Text>

      <Text style={styles.frase}>
        Treine melhor.
      </Text>

      <Text style={styles.frase}>
        Viva melhor.
      </Text>

      <View style={styles.banner}>

        <Text style={styles.bannerTexto}>

          Seu parceiro para uma vida mais saudável!

        </Text>

      </View>

      <Text style={styles.titulo}>
        Estatísticas
      </Text>

      <View style={styles.cards}>

        <View style={styles.card}>

          <Text style={styles.numero}>0</Text>

          <Text>Produtos</Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.numero}>0</Text>

          <Text>Treinos</Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.numero}>0</Text>

          <Text>Agenda</Text>

        </View>

      </View>

      <Text style={styles.titulo}>
        Acesso rápido
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Produtos')}
      >

        <Text style={styles.textoBotao}>
          👕 Produtos
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Treinos')}
      >

        <Text style={styles.textoBotao}>
          💪 Treinos
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Agenda')}
      >

        <Text style={styles.textoBotao}>
          📅 Agenda
        </Text>

      </TouchableOpacity>

    </ScrollView>

  );

}
const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#F8FAFC",
padding:20
},

logo:{
fontSize:30,
fontWeight:"bold",
color:"#2563EB",
marginTop:20
},

bemvindo:{
fontSize:24,
fontWeight:"bold",
marginTop:30
},

frase:{
fontSize:18,
color:"#555"
},

banner:{
backgroundColor:"#2563EB",
padding:25,
borderRadius:18,
marginTop:25,
marginBottom:25,

shadowColor:"#000",
shadowOpacity:0.2,
shadowRadius:6,
elevation:8
},

bannerTexto:{
fontSize:18,
color:"#FFF",
fontWeight:"bold",
textAlign:"center"
},

titulo:{
fontSize:22,
fontWeight:"bold",
marginBottom:15
},

cards:{
flexDirection:"row",
justifyContent:"space-between",
marginBottom:30
},

card:{
backgroundColor:"#FFF",
width:"31%",
padding:20,
borderRadius:15,
alignItems:"center",

shadowColor:"#000",
shadowOpacity:0.2,
shadowRadius:5,
elevation:5
},

numero:{
fontSize:28,
fontWeight:"bold",
color:"#2563EB"
},

botao:{
backgroundColor:"#2563EB",
padding:18,
borderRadius:15,
marginBottom:15,

shadowColor:"#000",
shadowOpacity:0.3,
shadowRadius:5,
elevation:6
},

textoBotao:{
color:"#FFF",
fontWeight:"bold",
fontSize:18,
textAlign:"center"
}

});