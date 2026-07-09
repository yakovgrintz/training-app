import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  root: {
    gap: 14,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'right',
  },
  card: {
    borderWidth: 1,
    borderColor: '#d9dee5',
    borderRadius: 8,
    backgroundColor: '#ffffff',
    padding: 14,
    gap: 10,
  },
  label: {
    textAlign: 'right',
    color: '#2f3a46',
    fontWeight: '700',
  },
  input: {
    minHeight: 40,
    borderWidth: 1,
    borderColor: '#cbd3dc',
    borderRadius: 6,
    padding: 8,
    textAlign: 'right',
  },
  row: {
    flexDirection: 'row-reverse',
    gap: 8,
    alignItems: 'center',
  },
  button: {
    minHeight: 42,
    borderRadius: 6,
    backgroundColor: '#1f6f5b',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  secondaryButton: {
    minHeight: 42,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#b8c2cc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  secondaryButtonText: {
    color: '#2f3a46',
    fontWeight: '700',
  },
  bodyText: {
    textAlign: 'right',
    color: '#5f6b7a',
  },
});
