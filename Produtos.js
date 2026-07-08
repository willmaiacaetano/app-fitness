import React from 'react';

import { createDrawerNavigator } from '@react-navigation/drawer';

import { Ionicons } from '@expo/vector-icons';

import Home from '../screens/Home';
import Produtos from '../screens/Produtos';
import Treinos from '../screens/Treinos';
import Agenda from '../screens/Agenda';
import Perfil from '../screens/Perfil';
import Sobre from '../screens/Sobre';

const Drawer = createDrawerNavigator();

export default function DrawerRoutes() {

  return (

    <Drawer.Navigator

      initialRouteName="Home"

      screenOptions={{

        headerStyle: {
          backgroundColor: '#2563EB'
        },

        headerTintColor: '#fff',

        headerTitleStyle: {
          fontWeight: 'bold'
        },

        drawerActiveTintColor: '#2563EB',

        drawerInactiveTintColor: '#555',

        drawerLabelStyle: {
          fontSize: 16
        }

      }}

    >

      <Drawer.Screen

        name="Home"

        component={Home}

        options={{
          drawerIcon: ({color,size}) => (
            <Ionicons
              name="home"
              color={color}
              size={size}
            />
          )
        }}

      />

      <Drawer.Screen

        name="Produtos"

        component={Produtos}

        options={{
          drawerIcon: ({color,size}) => (
            <Ionicons
              name="shirt"
              color={color}
              size={size}
            />
          )
        }}

      />

      <Drawer.Screen

        name="Treinos"

        component={Treinos}

        options={{
          drawerIcon: ({color,size}) => (
            <Ionicons
              name="barbell"
              color={color}
              size={size}
            />
          )
        }}

      />

      <Drawer.Screen

        name="Agenda"

        component={Agenda}

        options={{
          drawerIcon: ({color,size}) => (
            <Ionicons
              name="calendar"
              color={color}
              size={size}
            />
          )
        }}

      />

      <Drawer.Screen

        name="Perfil"

        component={Perfil}

        options={{
          drawerIcon: ({color,size}) => (
            <Ionicons
              name="person"
              color={color}
              size={size}
            />
          )
        }}

      />

      <Drawer.Screen

        name="Sobre"

        component={Sobre}

        options={{
          drawerIcon: ({color,size}) => (
            <Ionicons
              name="information-circle"
              color={color}
              size={size}
            />
          )
        }}

      />

    </Drawer.Navigator>

  );

}