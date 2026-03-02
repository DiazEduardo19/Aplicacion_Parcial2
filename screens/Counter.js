import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function Counter({navigation}) {
    const [count, setCount] = useState(0);

    const handleIncrement = () => {
        setCount(count + 1);
    };

    const handleRestar = () => {
        setCount(count - 1);
    };

    const handleReiniciar = () => {
        setCount(0);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Contador de números</Text>
            <Text style={styles.value}>{count}</Text>

            <TouchableOpacity style={styles.button} onPress={handleIncrement}>
                <Text style={styles.buttonText}>Sumar</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.button} onPress={handleRestar}>
                <Text style={styles.buttonText}>Restar</Text>
            </TouchableOpacity>

            <TouchableOpacity 
                style={styles.button} 
                onPress={() => navigation.navigate("ExampleEvent", { numero: count })}
            >
                <Text style={styles.buttonText}>Enviar contador a eventos</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleReiniciar}>
                <Text style={styles.buttonText}>Reiniciar a 0</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("HomeScreen")}>
                <Text style={styles.buttonText}>Volver a Home</Text>
            </TouchableOpacity>
            
            <Text style={styles.hint}>Estado del contador (useState).</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 24 },
    title: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
    value: { fontSize: 48, fontWeight: '800', marginBottom: 8 },
    hint: { fontSize: 14, opacity: 0.6, marginTop: 12 },
    button: { backgroundColor: '#9e0000', padding: 12, borderRadius: 8, marginTop: 8 },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: '600', textAlign: 'center' },
});