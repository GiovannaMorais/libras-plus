import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
export default function TabTwoScreen() {
  const { theme } = useTheme();
const isDark = theme === 'dark';

const colors = {
  background: isDark ? '#1C1C1E' : '#FFFFFF',
  heading: isDark ? '#0A84FF' : '#4A90E2',
  text: isDark ? '#F2F2F2' : '#333333',
};
return (
   <ScrollView contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}>
  <Text style={[styles.heading, { color: colors.heading }]}>✨ Bem-vindo ao Libras+</Text>

  <Text style={[styles.paragraph, { color: colors.text }]}>
    O <Text style={styles.bold}>Libras+</Text> é mais do que um aplicativo — é uma ponte entre mundos. Criado com carinho e propósito, ele nasceu para <Text style={styles.bold}>facilitar a comunicação entre pessoas surdas e ouvintes</Text>, promovendo inclusão, respeito e autonomia.
  </Text>

  <Text style={[styles.subheading, { color: colors.heading }]}>💡 O que você pode fazer aqui</Text>
  <View style={styles.list}>
    <Text style={[styles.item, { color: colors.text }]}>🎤 Traduzir Voz para Libras</Text>
    <Text style={[styles.item, { color: colors.text }]}>📝 Converter Texto em Fala</Text>
    <Text style={[styles.item, { color: colors.text }]}>📂 Acessar o Histórico de Conversas</Text>
    <Text style={[styles.item, { color: colors.text }]}>⚙️ Personalizar sua Experiência</Text>
  </View>

  <Text style={[styles.subheading, { color: colors.heading }]}>🤝 Por que isso importa</Text>
  <Text style={[styles.paragraph, { color: colors.text }]}>
    A comunicação é um direito de todos. O Libras+ foi desenvolvido com apoio técnico de profissionais da área de informática e inspirado nas necessidades reais da comunidade surda de Uberaba. Cada funcionalidade foi pensada para <Text style={styles.bold}>quebrar barreiras linguísticas</Text> e tornar o mundo mais acessível.
  </Text>

  <Text style={[styles.subheading, { color: colors.heading }]}>🚀 Pronto para começar?</Text>
  <Text style={[styles.paragraph, { color: colors.text }]}>
    Explore os recursos, experimente as ferramentas e compartilhe com quem precisa. <Text style={styles.bold}>Juntos, podemos transformar a forma como nos conectamos.</Text>
  </Text>
</ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#FFFFFF',
    gap: 16,
  },
  heading: {
    fontSize: 24,
    color: '#4A90E2',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subheading: {
    fontSize: 18,
    color: '#4A90E2',
    fontWeight: 'bold',
    marginTop: 16,
  },
  paragraph: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
  },
  bold: {
    fontWeight: 'bold',
  },
  list: {
    marginTop: 8,
    gap: 6,
  },
  item: {
    fontSize: 16,
    color: '#333333',
  },
});

