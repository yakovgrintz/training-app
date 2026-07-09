import React from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import type { AuthUser } from '@fitness/firebase';

import { mobileAuthCopy } from './MobileAuth.copy';
import { styles } from './MobileAuthScreen.styles';
import { useMobileAuthScreen } from './useMobileAuthScreen';

export type MobileAuthScreenProps = {
  onAuthenticated: (user: AuthUser) => void;
};

export const MobileAuthScreen = ({ onAuthenticated }: MobileAuthScreenProps) => {
  const s = useMobileAuthScreen(onAuthenticated);

  return (
    <View style={styles.root}>
      <Text style={styles.title}>{mobileAuthCopy.title}</Text>
      <Text style={styles.subtitle}>{mobileAuthCopy.subtitle}</Text>
      <View style={styles.field}>
        <Text style={styles.label}>{mobileAuthCopy.emailLabel}</Text>
        <TextInput autoCapitalize="none" keyboardType="email-address" onChangeText={s.setEmail} style={styles.input} value={s.email} />
      </View>
      <View style={styles.field}>
        <Text style={styles.label}>{mobileAuthCopy.passwordLabel}</Text>
        <TextInput onChangeText={s.setPassword} secureTextEntry={true} style={styles.input} value={s.password} />
      </View>
      {s.errorHe ? <Text style={styles.error}>{s.errorHe}</Text> : null}
      {s.messageHe ? <Text style={styles.message}>{s.messageHe}</Text> : null}
      <TouchableOpacity accessibilityRole="button" onPress={s.signIn} style={styles.button}>
        <Text style={styles.buttonText}>{s.isLoading ? mobileAuthCopy.signingIn : mobileAuthCopy.signIn}</Text>
      </TouchableOpacity>
      <TouchableOpacity accessibilityRole="button" onPress={s.resetPassword} style={styles.secondaryButton}>
        <Text style={styles.secondaryButtonText}>{s.isResetting ? mobileAuthCopy.resettingPassword : mobileAuthCopy.resetPassword}</Text>
      </TouchableOpacity>
    </View>
  );
};
