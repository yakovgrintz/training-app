import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import { healthImportCopy } from './HealthImport.copy';
import { styles } from './HealthImportScreen.styles';
import { useHealthImportScreen } from './useHealthImportScreen';

const formatDistance = (meters?: number) => `${((meters ?? 0) / 1000).toFixed(1)} ${healthImportCopy.kilometerUnit}`;
const formatDuration = (seconds: number) => `${Math.round(seconds / 60)} ${healthImportCopy.minuteUnit}`;

export const HealthImportScreen = () => {
  const s = useHealthImportScreen();

  return (
    <View style={styles.root}>
      <Text style={styles.title}>{healthImportCopy.title}</Text>
      <Text style={styles.subtitle}>{healthImportCopy.subtitle}</Text>
      <TouchableOpacity accessibilityRole="button" onPress={s.requestPermissions} style={styles.secondaryButton}>
        <Text style={styles.secondaryButtonText}>{healthImportCopy.requestPermissions}</Text>
      </TouchableOpacity>
      <TouchableOpacity accessibilityRole="button" onPress={s.loadRecentRuns} style={styles.button}>
        <Text style={styles.buttonText}>{healthImportCopy.loadRecentRuns}</Text>
      </TouchableOpacity>
      {s.selectedRun ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{s.selectedRun.titleHe}</Text>
          <Text style={styles.text}>
            {healthImportCopy.distance}: {formatDistance(s.selectedRun.distanceMeters)}
          </Text>
          <Text style={styles.text}>
            {healthImportCopy.duration}: {formatDuration(s.selectedRun.durationSeconds)}
          </Text>
          <Text style={styles.text}>{s.hasHeartRate ? `${s.selectedRun.avgHeartRateBpm ?? 0}` : healthImportCopy.missingHeartRate}</Text>
          <TouchableOpacity accessibilityRole="button" onPress={s.saveSelectedRun} style={styles.button}>
            <Text style={styles.buttonText}>{healthImportCopy.saveRun}</Text>
          </TouchableOpacity>
        </View>
      ) : null}
      {s.messageHe ? <Text style={styles.text}>{s.messageHe}</Text> : null}
      {s.savedLog ? <Text style={styles.text}>{healthImportCopy.saved}</Text> : null}
    </View>
  );
};
