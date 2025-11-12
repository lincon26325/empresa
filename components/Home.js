import React from 'react';
import { View, text } from 'react-native';
import { globalStyles } from ';;/global';

export default function Home() {
    return (
        <View style={globalStyles.section}>
            <Text style={globalStyles.title}>Bem vindo à nossa empresa</Text>
            <Text>Somos lideres em soluçõ tecnológicas para seu negócio.</Text>
        </View>
    );
}