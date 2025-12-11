import { useEffect, useState } from "react";
import { View, Text, Button, FlatList } from "react-native";
import axios from "axios";
import { API_URL } from "../config/api"; //acrescentada a importação da API_URL

export default function HomeScreen({ navigation }) {
  const [items, setItems] = useState([]);

  // Função para buscar todos os itens do backend ---> NÃO ESQUECER QUE É AQUI ONDE SE ALTERA O LOCALHOST PARA O IP DO COMPUTADOR, CASO QUEIRA TESTAR NO CELULAR
  const loadItems = async () => {
    const res = await axios.get(`${API_URL}/items`); //REFERÊNCIA À API_URL 
    setItems(res.data);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadItems);
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={{ padding: 20 }}>
      <Button title="Criar novo item" onPress={() => navigation.navigate("Create")} />

      <FlatList
        style={{ marginTop: 20 }}
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 15,
              borderWidth: 1,
              marginBottom: 10,
              borderRadius: 8,
            }}
          >
            <Text style={{ fontSize: 18 }}>{item.name}</Text>
            <Text>{item.description}</Text>

            <Button
              title="Editar"
              onPress={() => navigation.navigate("Edit", { item })}
            />

            <Button
              color="red"
              title="Excluir"
              onPress={async () => {
                 await axios.delete(`${API_URL}/items/${id}`); //REFERÊNCIA À API_URL
                loadItems();
              }}
            />
          </View>
        )}
      />
    </View>
  );
}
