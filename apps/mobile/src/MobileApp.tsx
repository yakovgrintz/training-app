import React from 'react';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';

import { StrengthLoggingScreen } from './features/strengthLogging/StrengthLoggingScreen';
import { TodayScreen } from './features/today/TodayScreen';
import { mobileAppCopy } from './MobileApp.copy';
import { styles } from './MobileApp.styles';
import { type MobileTab, useMobileApp } from './useMobileApp';

const tabs: Array<{ id: MobileTab; label: string }> = [
  { id: 'today', label: mobileAppCopy.tabs.today },
  { id: 'workout', label: mobileAppCopy.tabs.workout },
  { id: 'progress', label: mobileAppCopy.tabs.progress },
  { id: 'surveys', label: mobileAppCopy.tabs.surveys },
  { id: 'settings', label: mobileAppCopy.tabs.settings },
];

export const MobileApp = () => {
  const s = useMobileApp();

  const content =
    s.activeTab === 'today' ? (
      <TodayScreen />
    ) : s.activeTab === 'workout' ? (
      <StrengthLoggingScreen />
    ) : (
      <Text style={styles.placeholderText}>
        {s.activeTab === 'progress'
          ? mobileAppCopy.placeholders.progress
          : s.activeTab === 'surveys'
            ? mobileAppCopy.placeholders.surveys
            : mobileAppCopy.placeholders.settings}
      </Text>
    );

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.content}>{content}</View>
      <View style={styles.tabBar}>
        {tabs.map((tab) => (
          <TouchableOpacity
            accessibilityRole="button"
            key={tab.id}
            onPress={() => s.setActiveTab(tab.id)}
            style={[styles.tabButton, s.activeTab === tab.id ? styles.activeTab : null]}
          >
            <Text style={styles.tabText}>{tab.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
};
