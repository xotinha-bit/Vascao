import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.texto}>Meu Aplicativo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#6200ee",
    paddingVertical: 25,
    alignItems: "center",
    width: "100%",
    elevation: 5
  },

  texto: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold"
  }
});