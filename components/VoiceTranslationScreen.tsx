import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { ArrowLeft, Mic, Square, RotateCcw } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';

interface VoiceTranslationScreenProps {
  onBack: () => void;
}

export function VoiceTranslationScreen({ onBack }: VoiceTranslationScreenProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [transcription, setTranscription] = useState('');
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const colors = {
    background: isDark ? '#1C1C1E' : '#FFFFFF',
    text: isDark ? '#F2F2F2' : '#333333',
    subtext: isDark ? '#AAAAAA' : '#666666',
    box: isDark ? '#2C2C2E' : '#F3F4F6',
    accent: isDark ? '#0A84FF' : '#4A90E2',
    librasBox: isDark ? '#1E2A38' : '#E6F0FA',
    recording: '#EF4444',
  };

  const handleRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
      setTimeout(() => {
        setTranscription('Olá, como posso ajudar você hoje?');
      }, 2000);
    } else {
      setIsRecording(false);
    }
  };

  const handleReset = () => {
    setIsRecording(false);
    setTranscription('');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.iconButton}>
          <ArrowLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.accent }]}>
          Traduzir Voz para Libras
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity
          onPress={handleRecord}
          style={[
            styles.recordButton,
            { backgroundColor: isRecording ? colors.recording : colors.accent },
          ]}
        >
          {isRecording ? (
            <>
              <Square size={64} color="#FFFFFF" />
              <Text style={styles.recordText}>Parar</Text>
            </>
          ) : (
            <>
              <Mic size={64} color="#FFFFFF" />
              <Text style={styles.recordText}>Falar agora</Text>
            </>
          )}
        </TouchableOpacity>

        {isRecording && (
          <View style={styles.recordingIndicator}>
            <View style={[styles.pulseDot, { backgroundColor: colors.recording }]} />
            <View style={[styles.pulseDot, { backgroundColor: colors.recording, opacity: 0.8 }]} />
            <View style={[styles.pulseDot, { backgroundColor: colors.recording, opacity: 0.6 }]} />
            <Text style={[styles.recordingText, { color: colors.text }]}>Gravando...</Text>
          </View>
        )}

        {transcription !== '' && (
          <View style={styles.resultSection}>
            <View style={[styles.transcriptionBox, { backgroundColor: colors.box }]}>
              <Text style={[styles.transcriptionText, { color: colors.text }]}>
                {transcription}
              </Text>
            </View>

            <View style={[styles.librasBox, { backgroundColor: colors.librasBox }]}>
              <Text style={styles.librasEmoji}>🤟</Text>
              <Text style={[styles.librasText, { color: colors.text }]}>
                Sinais em Libras sendo exibidos
              </Text>
              <Text style={[styles.librasNote, { color: colors.subtext }]}>
                (Integração com VLibras ou avatar animado)
              </Text>
            </View>

            <TouchableOpacity onPress={handleReset} style={[styles.resetButton, { borderColor: colors.accent }]}>
              <RotateCcw size={20} color={colors.accent} />
              <Text style={[styles.resetText, { color: colors.accent }]}>Reiniciar</Text>
            </TouchableOpacity>
          </View>
        )}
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
    alignItems: 'center',
    gap: 24,
  },
  recordButton: {
    width: 192,
    height: 192,
    borderRadius: 96,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  recordText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  recordingIndicator: {
    alignItems: 'center',
    gap: 8,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  recordingText: {
    fontSize: 14,
    marginTop: 4,
  },
  resultSection: {
    width: '100%',
    maxWidth: 360,
    gap: 24,
  },
  transcriptionBox: {
    padding: 16,
    borderRadius: 8,
  },
  transcriptionText: {
    fontSize: 16,
  },
  librasBox: {
    padding: 24,
    borderRadius: 8,
    alignItems: 'center',
    minHeight: 300,
    justifyContent: 'center',
    gap: 8,
  },
  librasEmoji: {
    fontSize: 48,
  },
  librasText: {
    fontSize: 16,
    textAlign: 'center',
  },
  librasNote: {
    fontSize: 12,
    textAlign: 'center',
  },
  resetButton: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  resetText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});