import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
} from 'react-native';
import { ArrowLeft, Wifi, WifiOff, Sun, Moon, Info } from 'lucide-react-native';
import Slider from '@react-native-community/slider';
interface SettingsScreenProps {
  onBack: () => void;
}
import { useTheme } from '@/context/ThemeContext';


export function SettingsScreen({ onBack }: SettingsScreenProps) {
  const [offlineMode, setOfflineMode] = useState(false);

const { theme, toggleTheme } = useTheme();
const isDark = theme === 'dark';

const colors = {
  background: isDark ? '#1C1C1E' : '#FFFFFF',
  card: isDark ? '#2C2C2E' : '#F9FAFB',
  text: isDark ? '#F2F2F2' : '#333333',
  subtext: isDark ? '#AAAAAA' : '#666666',
  divider: isDark ? '#3A3A3C' : '#E5E7EB',
  accent: isDark ? '#0A84FF' : '#4A90E2',
  tipBox: isDark ? '#2A3542' : '#E6F0FA',
};

  const [speechSpeed, setSpeechSpeed] = useState(50);

  return (
<View style={[styles.container, { backgroundColor: colors.background }]}>
  <View style={styles.header}>
    <TouchableOpacity onPress={onBack} style={styles.iconButton}>
      <ArrowLeft size={24} color={colors.text} />
    </TouchableOpacity>
    <Text style={[styles.title, { color: colors.accent }]}>Configurações</Text>
  </View>

  <View style={styles.content}>
    <View style={[styles.card, { backgroundColor: colors.card }]}>
      {/* Modo Offline */}
      <View style={styles.row}>
        <View style={styles.rowLeft}>
          {offlineMode ? (
            <WifiOff size={24} color={colors.text} />
          ) : (
            <Wifi size={24} color={colors.text} />
          )}
          <View style={styles.labelGroup}>
            <Text style={[styles.label, { color: colors.text }]}>Modo Offline</Text>
            <Text style={[styles.sublabel, { color: colors.subtext }]}>
              Usar o app sem conexão com a internet
            </Text>
          </View>
        </View>
        <Switch
          value={offlineMode}
          onValueChange={setOfflineMode}
          trackColor={{ true: colors.accent, false: '#ccc' }}
        />
      </View>

      <View style={[styles.divider, { backgroundColor: colors.divider }]} />

      {/* Tema Escuro */}
      <View style={styles.row}>
        <View style={styles.rowLeft}>
          {theme === 'dark' ? (
            <Moon size={24} color={colors.text} />
          ) : (
            <Sun size={24} color={colors.text} />
          )}
          <View style={styles.labelGroup}>
            <Text style={[styles.label, { color: colors.text }]}>
              {`Tema ${theme === 'dark' ? 'Claro' : 'Escuro'}`}
            </Text>
            <Text style={[styles.sublabel, { color: colors.subtext }]}>
              Alternar entre tema claro e escuro
            </Text>
          </View>
        </View>
        <Switch
          value={theme === 'light'}
          onValueChange={toggleTheme}
          trackColor={{ true: colors.accent, false: '#ccc' }}
        />
      </View>

      <View style={[styles.divider, { backgroundColor: colors.divider }]} />

      {/* Velocidade da Fala */}
      <View style={styles.sliderSection}>
        <Text style={[styles.label, { color: colors.text }]}>Velocidade da Fala</Text>
        <Text style={[styles.sublabel, { color: colors.subtext }]}>
          Ajuste a velocidade da síntese de voz
        </Text>
        <View style={styles.sliderRow}>
          <Text style={[styles.sliderLabel, { color: colors.subtext }]}>Lenta</Text>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={100}
            step={1}
            value={speechSpeed}
            onValueChange={setSpeechSpeed}
            minimumTrackTintColor={colors.accent}
            maximumTrackTintColor="#ccc"
          />
          <Text style={[styles.sliderLabel, { color: colors.subtext }]}>Rápida</Text>
        </View>
        <Text style={[styles.speedValue, { color: colors.accent }]}>{speechSpeed}%</Text>
      </View>
    </View>

    {/* Botão Sobre */}
    <TouchableOpacity style={[styles.aboutButton, { borderColor: colors.accent }]}>
      <Info size={20} color={colors.accent} />
      <Text style={[styles.aboutText, { color: colors.accent }]}>Sobre o Aplicativo</Text>
    </TouchableOpacity>

    {/* Informações do app */}
    <View style={[styles.aboutCard, { backgroundColor: colors.tipBox }]}>
      <Text style={[styles.aboutTitle, { color: colors.accent }]}>Sobre o Libras+</Text>
      <Text style={[styles.aboutDescription, { color: colors.text }]}>
        O Libras+ é uma solução de tecnologia assistiva desenvolvida para promover a inclusão da comunidade surda em ambientes públicos e privados.
      </Text>
      <Text style={[styles.version, { color: colors.subtext }]}>Versão 1.0.0</Text>
    </View>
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
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  iconButton: {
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
    gap: 16,
  },
  card: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    padding: 16,
    gap: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  labelGroup: {
    flexShrink: 1,
  },
  label: {
    fontSize: 16,
    color: '#333333',
    fontWeight: 'bold',
  },
  sublabel: {
    fontSize: 13,
    color: '#666666',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  sliderSection: {
    gap: 8,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sliderLabel: {
    fontSize: 13,
    color: '#666666',
  },
  slider: {
    flex: 1,
  },
  speedValue: {
    textAlign: 'center',
    color: '#4A90E2',
    fontWeight: 'bold',
    marginTop: 8,
  },
  aboutButton: {
    borderWidth: 1,
    borderColor: '#4A90E2',
    borderRadius: 8,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  aboutText: {
    color: '#4A90E2',
    fontSize: 16,
    fontWeight: 'bold',
  },
  aboutCard: {
    backgroundColor: '#E6F0FA',
    borderRadius: 8,
    padding: 16,
    gap: 8,
  },
  aboutTitle: {
    color: '#4A90E2',
    fontSize: 16,
    fontWeight: 'bold',
  },
  aboutDescription: {
    color: '#333333',
    fontSize: 14,
  },
  version: {
    color: '#666666',
    fontSize: 12,
    marginTop: 8,
  },
});