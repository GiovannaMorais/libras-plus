import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '@/context/ThemeContext';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const { theme } = useTheme();

  const isDark = theme === 'dark';

  const backgroundColor = isDark ? '#1C1C1E' : '#FFFFFF';
  const textColor = isDark ? '#F2F2F2' : '#333333';
  const primaryColor = isDark ? '#0A84FF' : '#4A90E2';

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.content}>
        <Text style={styles.emoji}>🤟</Text>
        <Text style={[styles.title, { color: primaryColor }]}>Libras+</Text>
        <Text style={[styles.subtitle, { color: textColor }]}>
          Facilitando a comunicação entre surdos e ouvintes
        </Text>

        <TouchableOpacity style={[styles.button, { backgroundColor: primaryColor }]} onPress={onStart}>
          <Text style={styles.buttonText}>Iniciar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  content: {
    alignItems: 'center',
    maxWidth: 320,
    gap: 16,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    width: '100%',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});