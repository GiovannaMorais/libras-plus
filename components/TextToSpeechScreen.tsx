import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { ArrowLeft, Volume2 } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';

interface TextToSpeechScreenProps {
  onBack: () => void;
}

export function TextToSpeechScreen({ onBack }: TextToSpeechScreenProps) {
  const [text, setText] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const colors = {
    background: isDark ? '#1C1C1E' : '#FFFFFF',
    text: isDark ? '#F2F2F2' : '#333333',
    subtext: isDark ? '#AAAAAA' : '#666666',
    border: isDark ? '#3A3A3C' : '#D1D5DB',
    accent: isDark ? '#0A84FF' : '#4A90E2',
    tipBox: isDark ? '#2A3542' : '#E6F0FA',
  };

  const handleSpeak = () => {
    if (text.trim()) {
      setIsSpeaking(true);
      setTimeout(() => {
        setIsSpeaking(false);
      }, 2000);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.iconButton}>
          <ArrowLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.accent }]}>Texto para Fala</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Digite o texto:</Text>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Digite aqui o texto que deseja converter em fala..."
            placeholderTextColor={colors.subtext}
            multiline
            style={[
              styles.textarea,
              {
                color: colors.text,
                borderColor: colors.border,
              },
            ]}
          />
        </View>

        <TouchableOpacity
          onPress={handleSpeak}
          disabled={!text.trim() || isSpeaking}
          style={[
            styles.speakButton,
            { backgroundColor: colors.accent },
            (!text.trim() || isSpeaking) && styles.disabledButton,
          ]}
        >
          <Volume2 size={32} color="#FFFFFF" />
          <Text style={styles.speakText}>
            {isSpeaking ? 'Falando...' : 'Ouvir'}
          </Text>
        </TouchableOpacity>

        {isSpeaking && (
          <View style={styles.visualizer}>
            {[12, 16, 10, 14, 12].map((height, index) => (
              <View
                key={index}
                style={[styles.bar, { height, backgroundColor: colors.accent }]}
              />
            ))}
          </View>
        )}

        <View style={[styles.tipBox, { backgroundColor: colors.tipBox }]}>
          <Text style={[styles.tipText, { color: colors.text }]}>
            💡 <Text style={{ fontWeight: 'bold' }}>Dica:</Text> Esta funcionalidade utiliza síntese de voz para converter o texto digitado em áudio, facilitando a comunicação com pessoas ouvintes.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  iconButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 24,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
  },
  textarea: {
    minHeight: 160,
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  speakButton: {
    paddingVertical: 20,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  disabledButton: {
    opacity: 0.5,
  },
  speakText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  visualizer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 8,
  },
  bar: {
    width: 6,
    borderRadius: 4,
  },
  tipBox: {
    padding: 16,
    borderRadius: 8,
  },
  tipText: {
    fontSize: 14,
  },
});