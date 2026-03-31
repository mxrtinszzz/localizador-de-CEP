import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";

export default function App() {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState(null);
  const [loading, setLoading] = useState(false);

  const buscarCEP = async () => {
    if (cep.length !== 8 || isNaN(cep)) {
      Alert.alert("Erro", "Digite um CEP válido com 8 números");
      return;
    }

    setLoading(true);
    setEndereco(null);

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();

      if (data.erro) {
        Alert.alert("Erro", "CEP não encontrado");
      } else {
        setEndereco(data);
      }
    } catch (error) {
      Alert.alert("Erro", "Falha na conexão");
    }

    setLoading(false);
    setCep("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📍 Consulta de CEP</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o CEP"
        keyboardType="numeric"
        value={cep}
        onChangeText={setCep}
        maxLength={8}
      />

      <TouchableOpacity style={styles.button} onPress={buscarCEP}>
        <Text style={styles.buttonText}>Buscar</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#4A90E2" />}

      {endereco && (
        <View style={styles.card}>
          <Text style={styles.resultText}>
            📌 Rua: {endereco.logradouro || "Não informado"}
          </Text>

          <Text style={styles.resultText}>🏘️ Bairro: {endereco.bairro}</Text>

          <Text style={styles.resultText}>
            🌆 Cidade: {endereco.localidade}
          </Text>

          <Text style={styles.resultText}>🗺️ Estado: {endereco.uf}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
  },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#4A90E2",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    elevation: 3,
  },

  resultText: {
    fontSize: 16,
    marginBottom: 8,
  },
});
