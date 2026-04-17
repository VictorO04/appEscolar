import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TarefasScreen() {
  const tarefas = [
    { titulo: "Entregar atividade de lógica", status: "✅ Concluída" },
    { titulo: "Revisar navegação Drawer", status: "⏳ Pendente" },
    { titulo: "Estudar React Native", status: "⏳ Pendente" }
  ];

  return (
    <View style={styles.container}>
      {tarefas.map((tarefa, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.title}>{tarefa.titulo}</Text>
          <Text>{tarefa.status}</Text>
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
    backgroundColor: '#FFF9C4',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },
  title: {
    fontWeight: 'bold'
  }
});