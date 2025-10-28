import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { History, Mic, FileText, Settings } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';
interface MainScreenProps {
  onNavigate: (screen: string) => void;
}

export function MainScreen({ onNavigate }: MainScreenProps) {
  const { theme } = useTheme();
const isDark = theme === 'dark';

const colors = {
  background: isDark ? '#1C1C1E' : '#FFFFFF',
  text: isDark ? '#F2F2F2' : '#333333',
  accent: isDark ? '#0A84FF' : '#4A90E2',
  buttonText: '#FFFFFF',
};
  return (
 <View style={[styles.container, { backgroundColor: colors.background }]}>
  <View style={styles.header}>
    <Text style={[styles.title, { color: colors.accent }]}>Libras+</Text>
    <TouchableOpacity onPress={() => onNavigate('settings')} style={styles.iconButton}>
      <Settings width={24} height={24} stroke={colors.text} />
    </TouchableOpacity>
  </View>

  <View style={styles.buttonGroup}>
    <TouchableOpacity
      style={[styles.actionButton, { backgroundColor: colors.accent }]}
      onPress={() => onNavigate('voice')}
    >
      <Mic width={32} height={32} stroke={colors.buttonText} />
      <Text style={[styles.buttonText, { color: colors.buttonText }]}>Traduzir Voz para Libras</Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={[styles.actionButton, { backgroundColor: colors.accent }]}
      onPress={() => onNavigate('text')}
    >
      <FileText width={32} height={32} stroke={colors.buttonText} />
      <Text style={[styles.buttonText, { color: colors.buttonText }]}>Texto para Fala</Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={[styles.actionButton, { backgroundColor: colors.accent }]}
      onPress={() => onNavigate('history')}
    >
      <History size={32} color={colors.buttonText} />
      <Text style={[styles.buttonText, { color: colors.buttonText }]}>Histórico de Conversas</Text>
    </TouchableOpacity>
  </View>
</View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    color: '#4A90E2',
    fontWeight: 'bold',
  },
  iconButton: {
    padding: 8,
  },
  buttonGroup: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 24,
  },
  actionButton: {
    backgroundColor: '#4A90E2',
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderRadius: 8,
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    flexDirection: 'row',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});