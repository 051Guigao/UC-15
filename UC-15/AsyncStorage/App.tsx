
import { ScrollView, Text, StyleSheet } from 'react-native'
import CampoNome from './components/CampoNome'
import FotoPerfil from './components/FotoPerfil'
import ListaFavoritos from './components/ListaFavoritos'
import { useState } from 'react'
import TelaLogin from './components/TelaLogin'
import TelaPerfil from './components/TelaPerfil'

export default function App() {
  // Reúne os três componentes em uma tela com rolagem.
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Meu perfil</Text>
      <FotoPerfil />
      <CampoNome />
      <Text style={styles.titulo}>Meus favoritos</Text>
      <ListaFavoritos />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 60, gap: 24 },
  titulo: { fontSize: 22, fontWeight: 'bold' },
})


/* export default function App() {
  
  const [tela, setTela] = useState<string>('Login')

  
  const navigation = { navigate: (nome: string) => setTela(nome) }

  if (tela === 'Perfil') return <TelaPerfil navigation={navigation} />
  return <TelaLogin navigation={navigation} />
} */
