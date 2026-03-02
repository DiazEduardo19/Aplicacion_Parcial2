import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function AboutMe({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sobre mí</Text>
      <Text style={styles.text}>
        Hola, mi nombre es Eduardo Diaz Hernandez. Soy estudiante de Tecnologías de la Información cursando actualmente el 5° cuatrimestre. Me apasiona el desarrollo de apps móviles y la tecnología.
      </Text>

      <Button 
        title="Comidas favoritas" 
        color="#9e0000" 
        onPress={() => navigation.navigate("FoodFav")} 
      />
      <Button 
        title="Películas favoritas" 
        color="#9e0000" 
        onPress={() => navigation.navigate("MoviesFav")} 
      />
      <Button 
        title="Volver a Home" 
        color="#9e0000" 
        onPress={() => navigation.navigate("HomeScreen")} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#f9f9f9" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20, color: "#333" },
  text: { fontSize: 18, marginBottom: 30, textAlign: "center", color: "#9a0000" },
});