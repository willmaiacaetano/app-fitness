import React from 'react';

import { View,Text } from 'react-native';

import GLOBAL from '../styles/global';

export default function Agenda(){

    return(

        <View style={GLOBAL.container}>

            <Text style={GLOBAL.titulo}>
                📅 Agenda
            </Text>

            <Text style={GLOBAL.texto}>
              Organize seu dia a dia.
            </Text>

        </View>

    );

}
