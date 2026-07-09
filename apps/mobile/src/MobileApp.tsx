import React from 'react';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';

import { mobileAuthCopy } from './features/auth/MobileAuth.copy';
import { MobileAuthScreen } from './features/auth/MobileAuthScreen';
import { HealthImportScreen } from './features/healthImport/HealthImportScreen';
import { StrengthLoggingScreen } from './features/strengthLogging/StrengthLoggingScreen';
import { TodayScreen } from './features/today/TodayScreen';
import { mobileAppCopy } from './MobileApp.copy';
import { styles } from './MobileApp.styles';
import { type MobileTab, useMobileApp } from './useMobileApp';

const tabs: Array<{ id: MobileTab; label: string }> = [
  { id: 'today', label: mobileAppCopy.tabs.today },
  { id: 'workout', label: mobileAppCopy.tabs.workout },
  { id: 'runs', label: mobileAppCopy.tabs.runs },
  { id: 'progress', label: mobileAppCopy.tabs.progress },
  { id: 'surveys', label: mobileAppCopy.tabs.surveys },
  { id: 'settings', label: mobileAppCopy.tabs.settings },
];

export const MobileApp = () => {
  const s = useMobileApp();

  if (s.status === 'loading') {
    return (
      <SafeAreaView style={styles.root}>
        <Text style={styles.placeholderText}>{mobileAuthCopy.loading}</Text>
      </SafeAreaView>
    );
  }

  if (s.status === 'configuration_error') {
    return (
      <SafeAreaView style={styles.root}>
        <Text style={styles.placeholderText}>{s.errorHe}</Text>
      </SafeAreaView>
    );
  }

  if (s.status === 'unauthenticated') {
    return (
      <SafeAreaView style={styles.root}>
        <MobileAuthScreen onAuthenticated={s.setAuthenticatedUser} />
      </SafeAreaView>
    );
  }

  const content =
    s.activeTab === 'today' ? (
      <TodayScreen />
    ) : s.activeTab === 'workout' ? (
      <StrengthLoggingScreen />
    ) : s.activeTab === 'runs' ? (
      <HealthImportScreen />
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
      <View style={styles.authBar}>
        <Text style={styles.authText}>
          {mobileAppCopy.signedInAs}
          {s.user?.email ?? ''}
        </Text>
        <TouchableOpacity accessibilityRole="button" onPress={s.signOut} style={styles.signOutButton}>
          <Text style={styles.signOutText}>{mobileAuthCopy.signOut}</Text>
        </TouchableOpacity>
      </View>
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
