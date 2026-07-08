import React from 'react';

import { View, Text} from 'react-native';

import GLOBAL from '../styles/global';

export default function Sobre(){

    return(

        <View style={GLOBAL.container}>

            <Text style={GLOBAL.titulo}>
                ℹ Sobre
            </Text>

            <Text style={GLOBAL.texto}>
                Sobre a empresa.
            </Text>

        </View>

    );

}
