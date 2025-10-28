import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
export default function TabLayout() {
  const { theme } = useTheme();
  let themeColor;
  if (theme === 'dark') {
    themeColor = Colors.dark.tint;
  } else {
    themeColor = Colors.light.tint;
  }

 


  return (
    <Tabs 
      screenOptions={{
        tabBarActiveTintColor: themeColor,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon:  ({ color }) =>  <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
    </Tabs>

  );
}
