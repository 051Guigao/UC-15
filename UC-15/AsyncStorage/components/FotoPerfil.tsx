import { useState, useEffect } from 'react'
import { View, Image, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native'
import * as ImagePicker from 'expo-image-picker'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { File, Paths } from 'expo-file-system'

const CHAVE_FOTO = '@app:foto_perfil'

const FotoPerfil = () => {
  const [foto, setFoto] = useState<string | null>(null)

  // Bloqueia alterações durante o carregamento e as operações de escrita.
  const [ocupado, setOcupado] = useState(true)

  // Executa a leitura inicial quando o componente é montado.
  useEffect(() => {
    const carregar = async () => {
      try {
        // Recupera o nome do arquivo, não a imagem em si.
        const nomeArquivo = await AsyncStorage.getItem(CHAVE_FOTO)
        if (nomeArquivo) {
          // Reconstrói o caminho e verifica se a imagem ainda existe.
          const arquivo = new File(Paths.document, nomeArquivo)
          if (arquivo.exists) setFoto(arquivo.uri)
        }
      } catch (erro) {
        console.error('Não foi possível carregar os dados.', erro)
        Alert.alert('Erro', 'Não foi possível carregar os dados.')
      } finally {
        setOcupado(false)
      }
    }
    carregar()
  }, [])

  const escolherFoto = async () => {
    if (ocupado) return
    setOcupado(true)

    try {
      // Abre a galeria para o usuário escolher uma imagem.
      const resultado = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.8,
      })

      // Continua somente se o usuário não cancelou a seleção.
      if (!resultado.canceled) {
        // Define a origem e o destino permanente do arquivo.
        const origem = new File(resultado.assets[0].uri)
        const destino = new File(
          Paths.document,
          `perfil_${Date.now()}${origem.extension}`
        )

        // Copia a imagem antes de salvar a referência.
        await origem.copy(destino)
        await AsyncStorage.setItem(CHAVE_FOTO, destino.name)

        // Atualiza a tela após salvar a nova referência.
        setFoto(destino.uri)

        // Apaga a foto anterior para não acumular arquivos.
        if (foto) {
          const anterior = new File(foto)
          if (anterior.exists) await anterior.delete()
        }

      }
    } catch (erro) {
      console.error('Não foi possível salvar a foto.', erro)
      Alert.alert('Erro', 'Não foi possível salvar a foto.')
    } finally {
      setOcupado(false)
    }
  }

  const removerFoto = async () => {
    if (ocupado) return
    setOcupado(true)

    try {
      // Remove a referência salva e limpa o estado.
      await AsyncStorage.removeItem(CHAVE_FOTO)
      setFoto(null)

      // Remove também o arquivo físico, caso exista.
      if (foto) {
        const arquivo = new File(foto)
        if (arquivo.exists) await arquivo.delete()
      }
    } catch (erro) {
      console.error('Não foi possível remover a foto.', erro)
      Alert.alert('Erro', 'Não foi possível remover a foto.')
    } finally {
      setOcupado(false)
    }
  }

  return (
    <View style={styles.container}>
      {foto ? (
        <Image source={{ uri: foto }} style={styles.foto} />
      ) : (
        <View style={styles.placeholder} />
      )}
      <TouchableOpacity disabled={ocupado} style={styles.botao} onPress={escolherFoto}>
        <Text>Trocar foto</Text>
      </TouchableOpacity>
      <TouchableOpacity disabled={ocupado} style={styles.remover} onPress={removerFoto}>
        <Text>Remover foto</Text>
      </TouchableOpacity>
    </View>
  )
}

export default FotoPerfil

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 14 },
  foto: { width: 120, height: 120, borderRadius: 60 },
  placeholder: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#eee' },
  botao: { backgroundColor: '#4ade9e', padding: 12, borderRadius: 10 },
  remover: { backgroundColor: '#fca5a5', padding: 12, borderRadius: 10 },
})