import React, { useState } from "react";
import { SafeAreaView,ScrollView } from 'react-native';
import { globalStyles } from ';;/global';
//importando componentes
import { globalStyles } from './global';
import Header from './componentes/Header';
import Footer from './componentes/Footer';
import Home from './componentes/Home';
import About from './componentes/About';
import Services from './componentes/Services';
import Contact from './componentes/Contact';
import { useState } from 'react';

export default function App() {
  const [pagina, setPagina] = useState('home');
  const renderPage = () => {
    switch (pagina) {
      case 'nome':
        return <Home />;
      case 'sobre':
        return <About />;
      case 'services':
        return <Services />;
      case 'contato':
        return <Contact />;
      default:
        return <Home />;

    }

  };
return (
  <SafeAreaView style={globalStyles.container}>
    <Header pagina={pagina} setPagina={setPagina}>
      
    </Header>
  </SafeAreaView>
)
}

