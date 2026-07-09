import React from 'react';
import { ScrollView, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { strengthLoggingCopy } from './StrengthLogging.copy';
import { styles } from './StrengthLoggingScreen.styles';
import { useStrengthLoggingScreen } from './useStrengthLoggingScreen';

export const StrengthLoggingScreen = () => {
  const s = useStrengthLoggingScreen();

  return (
    <ScrollView contentContainerStyle={styles.root}>
      <Text style={styles.title}>{strengthLoggingCopy.title}</Text>
      <View style={styles.card}>
        <Text style={styles.label}>{s.exercise?.nameHeSnapshot}</Text>
        <Text style={styles.bodyText}>
          {strengthLoggingCopy.target}: {s.exercise?.targetTextHe}
        </Text>
      </View>

      {s.sets.map((set) => (
        <View style={styles.card} key={set.setNumber}>
          <Text style={styles.label}>
            {strengthLoggingCopy.setLabel} {set.setNumber}
          </Text>
          <TextInput
            keyboardType="number-pad"
            placeholder={strengthLoggingCopy.reps}
            style={styles.input}
            value={set.actualReps?.toString() ?? ''}
            onChangeText={(value) => s.updateSet(set.setNumber, { actualReps: value ? Number(value) : 0 })}
          />
          <TextInput
            keyboardType="number-pad"
            placeholder={strengthLoggingCopy.load}
            style={styles.input}
            value={set.loadKg?.toString() ?? ''}
            onChangeText={(value) => s.updateSet(set.setNumber, { loadKg: value ? Number(value) : 0 })}
          />
          <View style={styles.row}>
            <Text style={styles.label}>{strengthLoggingCopy.failure}</Text>
            <Switch value={set.reachedFailure ?? false} onValueChange={(value) => s.updateSet(set.setNumber, { reachedFailure: value })} />
          </View>
          <TouchableOpacity style={styles.secondaryButton} onPress={() => s.removeSet(set.setNumber)}>
            <Text style={styles.secondaryButtonText}>{strengthLoggingCopy.removeSet}</Text>
          </TouchableOpacity>
        </View>
      ))}

      <TouchableOpacity style={styles.secondaryButton} onPress={s.addSet}>
        <Text style={styles.secondaryButtonText}>{strengthLoggingCopy.addSet}</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.label}>{strengthLoggingCopy.restCue}</Text>
        {s.restCuePreviews.map((cue) => (
          <Text style={styles.bodyText} key={cue.cueId}>
            {cue.labelHe}
          </Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>{strengthLoggingCopy.surveyTitle}</Text>
        <TextInput
          keyboardType="number-pad"
          placeholder={strengthLoggingCopy.difficulty}
          style={styles.input}
          value={s.difficulty?.toString() ?? ''}
          onChangeText={(value) => s.setDifficulty(value ? Number(value) : null)}
        />
        <TextInput placeholder={strengthLoggingCopy.notes} style={styles.input} value={s.notesHe} onChangeText={s.setNotesHe} />
      </View>

      <TouchableOpacity style={styles.button} onPress={s.saveCompleted}>
        <Text style={styles.buttonText}>{strengthLoggingCopy.saveCompleted}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.secondaryButton} onPress={s.saveSkipped}>
        <Text style={styles.secondaryButtonText}>{strengthLoggingCopy.saveSkipped}</Text>
      </TouchableOpacity>
      {s.lastSaveState ? <Text style={styles.bodyText}>{s.lastSaveState}</Text> : null}
    </ScrollView>
  );
};
