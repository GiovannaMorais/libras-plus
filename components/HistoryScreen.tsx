import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { ArrowLeft, Eye, Trash2 } from 'react-native-feather';
import { useTheme } from '@/context/ThemeContext';
interface HistoryScreenProps {
  onBack: () => void;
}

interface HistoryItem {
  id: string;
  date: string;
  time: string;
  type: 'voice' | 'text';
  content: string;
}

export function HistoryScreen({ onBack }: HistoryScreenProps) {
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      id: '1',
      date: '28/10/2025',
      time: '14:30',
      type: 'voice',
      content: 'Olá, como posso ajudar você hoje?',
    },
    {
      id: '2',
      date: '28/10/2025',
      time: '10:15',
      type: 'text',
      content: 'Preciso marcar uma consulta médica',
    },
    {
      id: '3',
      date: '27/10/2025',
      time: '16:45',
      type: 'voice',
      content: 'Qual é o horário de funcionamento?',
    },
    {
      id: '4',
      date: '27/10/2025',
      time: '09:20',
      type: 'text',
      content: 'Gostaria de informações sobre o produto',
    },
  ]);

  const handleDelete = (id: string) => {
    setHistory(history.filter((item) => item.id !== id));
  };
const { theme } = useTheme();
const isDark = theme === 'dark';

const colors = {
  background: isDark ? '#1C1C1E' : '#FFFFFF',
  card: isDark ? '#2C2C2E' : '#F9FAFB',
  border: isDark ? '#3A3A3C' : '#E5E7EB',
  text: isDark ? '#F2F2F2' : '#333333',
  subtext: isDark ? '#AAAAAA' : '#666666',
  badgeBg: isDark ? '#1E2A38' : '#E6F0FA',
  badgeText: isDark ? '#0A84FF' : '#4A90E2',
  accent: isDark ? '#0A84FF' : '#4A90E2',
};
  return (
<View style={[styles.container, { backgroundColor: colors.background }]}>
  <View style={styles.header}>
    <TouchableOpacity onPress={onBack} style={styles.backButton}>
      <ArrowLeft width={24} height={24} stroke={colors.text} />
    </TouchableOpacity>
    <Text style={[styles.title, { color: colors.accent }]}>Histórico de Conversas</Text>
  </View>

  <ScrollView contentContainerStyle={styles.content}>
    {history.length === 0 ? (
      <View style={styles.empty}>
        <Text style={[styles.emptyText, { color: colors.subtext }]}>Nenhuma conversa no histórico</Text>
      </View>
    ) : (
      history.map((item) => (
        <View key={item.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.cardHeader}>
            <View style={styles.cardInfo}>
              <Text style={[styles.typeBadge, { backgroundColor: colors.badgeBg, color: colors.badgeText }]}>
                {item.type === 'voice' ? '🎤 Voz' : '📝 Texto'}
              </Text>
              <Text style={[styles.timestamp, { color: colors.subtext }]}>
                {item.date} às {item.time}
              </Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity style={styles.iconButton}>
                <Eye width={20} height={20} stroke={colors.accent} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconButton}
                onPress={() => handleDelete(item.id)}
              >
                <Trash2 width={20} height={20} stroke="#FF3B30" />
              </TouchableOpacity>
            </View>
          </View>
          <Text style={[styles.contentText, { color: colors.text }]}>{item.content}</Text>
        </View>
      ))
    )}
  </ScrollView>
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
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    color: '#4A90E2',
    fontWeight: 'bold',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  empty: {
    paddingVertical: 64,
    alignItems: 'center',
  },
  emptyText: {
    color: '#999999',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  typeBadge: {
    backgroundColor: '#E6F0FA',
    color: '#4A90E2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 12,
  },
  timestamp: {
    fontSize: 12,
    color: '#666666',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    padding: 4,
  },
  contentText: {
    fontSize: 14,
    color: '#333333',
  },
});