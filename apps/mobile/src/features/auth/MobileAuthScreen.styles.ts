import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    gap: 16,
    padding: 20,
  },
  title: {
    color: '#16221f',
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'right',
  },
  subtitle: {
    color: '#5f6b7a',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'right',
  },
  field: {
    gap: 8,
  },
  label: {
    color: '#2f3a46',
    fontWeight: '700',
    textAlign: 'right',
  },
  input: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: '#cbd3dc',
    borderRadius: 6,
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
    textAlign: 'right',
  },
  button: {
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    backgroundColor: '#1f6f5b',
  },
  secondaryButton: {
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#cbd3dc',
    borderRadius: 6,
    backgroundColor: '#ffffff',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '800',
  },
  secondaryButtonText: {
    color: '#2f3a46',
    fontWeight: '800',
  },
  message: {
    color: '#1f6f5b',
    textAlign: 'right',
  },
  error: {
    color: '#9a3412',
    textAlign: 'right',
  },
  status: {
    flex: 1,
    padding: 20,
    textAlign: 'right',
    textAlignVertical: 'center',
  },
});
