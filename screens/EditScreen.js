import { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import axios from "axios";
import { API_URL } from "../config/api"; //acrescentada a importação da API_URL


export default function EditScreen({ route, navigation }) {
  const { item } = route.params;

  const [name, setName] = useState(item.name);
  const [description, setDescription] = useState(item.description);

  // Atualiza item no backend
  const update = async () => {
    await axios.put(`${API_URL}/items/${item.id}`, { //REFERÊNCIA À API_URL 
      name,
      description,
    });

    navigation.goBack();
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

      <Button title="Atualizar" onPress={update} />
    </View>
  );
}
