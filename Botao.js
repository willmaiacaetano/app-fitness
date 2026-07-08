import React from 'react';

import { View, Text } from 'react-native';

import GLOBAL from '../styles/global';

export default function Home(){

    return(

        <View style={GLOBAL.container}>

            <Text style={GLOBAL.titulo}>
                👤 Perfil
            </Text>

            <Text style={GLOBAL.texto}>
                Cadastre seu perfil.
            </Text>

        </View>

    );

}
