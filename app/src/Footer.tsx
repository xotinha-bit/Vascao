import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.texto}>© 2026 Meu App</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: "#eee",
    padding: 15,
    alignItems: "center",
    width: "100%"
  },

  texto: {
    fontSize: 14,
    color: "#555"
  }
});