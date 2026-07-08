import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './TodayScreen.styles';
import { useTodayScreen } from './useTodayScreen';

export const TodayScreen = () => {
  const s = useTodayScreen();

  return (
    <View style={styles.root}>
      <Text style={styles.title}>{s.titleHe}</Text>
    </View>
  );
};
