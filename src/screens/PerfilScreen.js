import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PerfilScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.avatar}>😎</Text>
      <Text style={styles.name}>João Silva</Text>
      <Text>Turma: 3º Ano A</Text>
      <Text>Curso: Desenvolvimento de Sistemas</Text>
      <Text style={styles.frase}>
        "Sempre aprendendo algo novo todos os dias!"
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E3F2FD'
  },
  avatar: {
    fontSize: 80
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold'
  },
  frase: {
    marginTop: 10,
    fontStyle: 'italic'
  }
});