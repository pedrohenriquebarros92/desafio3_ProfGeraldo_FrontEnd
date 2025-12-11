import { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import axios from "axios";
import { API_URL } from "../config/api"; //acrescentada a importação da API_URL

export default function CreateScreen({ navigation }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  // Função que envia o item criado para o backend
  const save = async () => {
      await axios.post(`${API_URL}/items`, {  //REFERÊNCIA À API_URL
      name,
      description,
    });

    navigation.goBack(); // Volta para a Home
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Nome:</Text>
      <TextInput
        style={{ borderWidth: 1, marginVertical: 10 }}
        value={name}
        onChangeText={setName}
      />

      <Text>Descrição:</Text>
      <TextInput
        style={{ borderWidth: 1, marginVertical: 10 }}
        value={description}
        onChangeText={setDescription}
      />

      <Button title="Salvar" onPress={save} />
    </View>
  );
}
