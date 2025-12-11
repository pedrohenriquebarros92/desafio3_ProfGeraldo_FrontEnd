// config/api.js

//Para trocar apenas este IP do coputador quando precisar. Só indo em "ipconfig" no terminal cmd do computador e pegando o IPv4
// Mantenha sempre sem barra no final
export const API_URL = "http://172.22.32.1:3000/api";

/* ---> Depois de fazer isso, só precisa alterar uma única vez, já que na pasta de "screens" 
todos os arquivos já importam essa pasta "config" e fazem referência a essa URL.

---> É bom também, fazer o teste no navegador do celular, basta digitar o endereço http://192.168.1.3:3000/api/items no navegador do celular
e se aparecer "[]" ou "[ { id: 1, name: "Teste", description: "..." } ]", o backend tá funcionando.*/