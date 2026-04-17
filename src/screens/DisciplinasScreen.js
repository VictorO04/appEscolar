import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DisciplinasScreen() {
  const disciplinas = [
    "📐 Matemática",
    "📖 Português",
  ];

  return (
    <View style={styles.container}>
      {disciplinas.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.text}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  card: {
    backgroundColor: '#C8E6C9',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },
  text: {
    fontSize: 18
  }
});