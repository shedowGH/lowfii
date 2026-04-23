import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
export default function App() {
  const [nome, setNome] = useState('');
  const [foto, setFoto] = useState(null);
  const [som, setSom] = useState(null);
  const [posts, setPosts] = useState([]);
  async function tirarfoto() {
    const permissao = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissao.granted) {
      alert('permissão negada');
      return;
    }
    const resultado = await ImagePicker.launchCameraAsync();
    if (!resultado.canceled) {
      setFoto(resultado.assets[0].uri);
    }
  }
  async function selecionarSom() {
    const resultado = await DocumentPicker.getDocumentAsync({
      type: 'audio/*',
    });
    if (!resultado.canceled) {
      setSom(resultado.assets[0]);
    }
  }
  function postar() {
    if (nome === '' || foto === null || som === null) {
      alert('Preencha o nome, tire uma foto e escolha uma música!');
      return;
    }
    const novopost = {
      id: Date.now().toString(),
      nome: nome,
      image: foto,
      musica: som.name,
    };
    setPosts([novopost, ...posts]);
    setNome('');
    setFoto(null);
    setSom(null);
  }
  function renderizarItem({ item }) {
    return (
      <View style={styles.card}>
        <Text style={styles.usuario}>{item.nome}</Text>
        <Image source={{ uri: item.image }} style={styles.imageFeed} />
        <Text style={styles.musicaText}>{item.musica}</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>lo-fi vibes</Text>
      <TextInput
        style={styles.input}
        placeholder="nome da musica"
        placeholderTextColor="#888"
        value={nome}
        onChangeText={setNome}
      />
      <TouchableOpacity style={styles.botao} onPress={tirarfoto}>
        <Text style={styles.textoBotao}>Tirar Foto</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.botao} onPress={selecionarSom}>
        <Text style={styles.textoBotao}>
          {' '}
          {som ? som.name : 'Escolher Música'}
        </Text>
      </TouchableOpacity>
      {foto && <Image source={{ uri: foto }} style={styles.preview} />}
      <TouchableOpacity style={styles.botaoPostar} onPress={postar}>
        <Text style={styles.textoBotao}>postar</Text>
      </TouchableOpacity>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderizarItem}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0f172a',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#a29bfe',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 20,
  },
  input: {
    backgroundColor: '#1e293b',
    color: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  botao: {
    backgroundColor: '#3498db',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  botaoPostar: {
    backgroundColor: '#27ae60',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  textoBotao: {
    fontWeight: 'bold',
    color: '#fff',
  },
  preview: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#1e293b',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  usuario: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  musicaText: {
    color: '#a29bfe',
    marginTop: 10,
    fontStyle: 'italic',
  },
  imageFeed: {
    width: '100%',
    height: 250,
    borderRadius: 10,
  },
});
