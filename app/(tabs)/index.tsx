import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';

import { WelcomeScreen } from '../../components/WelcomeScreen';
import { MainScreen } from '../../components/MainScreen';
import { VoiceTranslationScreen } from '../../components/VoiceTranslationScreen';
import { TextToSpeechScreen } from '../../components/TextToSpeechScreen';
import { HistoryScreen } from '../../components/HistoryScreen';
import { SettingsScreen } from '../../components/SettingsScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<
    'welcome' | 'main' | 'voice' | 'text' | 'history' | 'settings'
  >('welcome');

  const handleStart = () => {
    setCurrentScreen('main');
  };

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen as any);
  };

  const handleBack = () => {
    setCurrentScreen('main');
  };

  return (
    
      <View style={styles.container}>
        {currentScreen === 'welcome' && <WelcomeScreen onStart={handleStart} />}
        {currentScreen === 'main' && <MainScreen onNavigate={handleNavigate} />}
        {currentScreen === 'voice' && <VoiceTranslationScreen onBack={handleBack} />}
        {currentScreen === 'text' && <TextToSpeechScreen onBack={handleBack} />}
        {currentScreen === 'history' && <HistoryScreen onBack={handleBack} />}
        {currentScreen === 'settings' && <SettingsScreen onBack={handleBack} />}
      </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});