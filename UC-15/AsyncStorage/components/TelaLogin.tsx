import { useState, useEffect } from 'react'
import { StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

const TelaLogin = ({ navigation }: any) => {
  const [nome, setNome] = useState<string>('')
  const [senha, setSenha] = useState<string>('')

  const [ocupado, setOcupado] = useState(true)

  useEffect(() => {
    const carregar = async () => {
      try {
        
        const salvo = await AsyncStorage.getItem('nome')
        if (salvo !== null) setNome(salvo)
      } catch (erro) {
        console.error('Não foi possível carregar os dados.', erro)
        Alert.alert('Erro', 'Não foi possível carregar os dados.')
      } finally {
        setOcupado(false)
      }
    }
    carregar()
  }, [])

  const entrar = async () => {
    if (ocupado) return

    const nomeLimpo = nome.trim()
    if (!nomeLimpo) {
      Alert.alert('Atenção', 'Digite seu nome.')
      return
    }

    setOcupado(true)
    try {
      
      await AsyncStorage.setItem('nome', nomeLimpo)
      navigation.navigate('Perfil')
    } catch (erro) {
      console.error('Não foi possível salvar o nome.', erro)
      Alert.alert('Erro', 'Não foi possível salvar o nome.')
    } finally {
      setOcupado(false)
    }
  }

  return (
    <View style={styles.tela}>
      <View style={styles.card}>
        <Text style={styles.titulo}>Bem-vindo de volta</Text>
        <Text style={styles.subtitulo}>Efetue o login em sua conta</Text>

        <TextInput
          editable={!ocupado}
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholder="Digite seu login (nome)"
          placeholderTextColor="#9CA3AF"
        />
        <TextInput
          editable={!ocupado}
          style={styles.input}
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          placeholder="Digite sua senha"
          placeholderTextColor="#9CA3AF"
        />

        <TouchableOpacity disabled={ocupado} style={styles.botao} activeOpacity={0.7} onPress={entrar}>
          <Text style={styles.textoBotao}>Entrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default TelaLogin

const styles = StyleSheet.create({
  botao: {
    height: 50,
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    elevation: 3,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  input: {
    borderWidth: 1, borderColor: '#ccc', borderRadius: 8,
    padding: 10, marginBottom: 12,
  },
  textoBotao: { color: '#fff', textAlign: 'center', fontWeight: '600' },
  tela: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#F2F4F8',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 24,
  },
})
