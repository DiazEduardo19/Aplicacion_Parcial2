import React from "react";
import { View, Text, StyleSheet, Alert, TouchableOpacity } from "react-native";

export default function ExampleEvent({ navigation, route }) {
  const { nombre, numero } = route.params || {};

  const handlePress = () => {
    Alert.alert("¡Botón presionado!", "Has interactuado con el botón.");
  };

  const handleShowData = () => {
    Alert.alert("Datos recibidos", `Contador: ${numero}`);
  };

  return (
    <View style={styles.container}>
      {numero !== undefined && (
        <Text style={styles.Text}>Contador recibido: {numero}</Text>
      )}

      <Text style={styles.Text}>Ejemplo eventos</Text>
      {nombre && <Text style={styles.Text}>Hola, {nombre}</Text>}

      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>Dame clic</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleShowData}>
        <Text style={styles.buttonText}>Mostrar los datos recibidos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("HomeScreen")}
      >
        <Text style={styles.buttonText}>Volver al home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  Text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#ab0000",
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});