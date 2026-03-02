import React from "react";
import { View, Text, Image, Button, StyleSheet } from "react-native";

export default function FoodFav({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis comidas favoritas</Text>

      <Image source={require('../assets/tacos_tripa.png')} style={styles.image} />
      <Image source={require('../assets/pizza_champinones.png')} style={styles.image} />
      <Image source={require('../assets/tostada_pulpo.jpg')} style={styles.image} />

      <Button
        title="Volver a Home"
        color="#9e0000"
        onPress={() => navigation.navigate("HomeScreen")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#000000",
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 15,
    borderRadius: 10,
  },
});