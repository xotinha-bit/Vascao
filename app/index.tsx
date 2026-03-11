import React from "react";
import { View, StyleSheet, Alert } from "react-native";

import Header from "./src/Header";
import Footer from "./src/Footer";
import Botao from "./src/Botao";

export default function Index() {

  function clicar() {
    Alert.alert("Botão clicado!");
  }

  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.content}>
        <Botao
          titulo="Clique aqui"
          onPress={clicar}
        />
      </View>

      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
});