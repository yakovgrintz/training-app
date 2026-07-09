import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  root: {
    gap: 16,
  },
  title: {
    color: '#16221f',
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'right',
  },
  subtitle: {
    color: '#5f6b7a',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'right',
  },
  card: {
    gap: 8,
    borderWidth: 1,
    borderColor: '#d9dee5',
    borderRadius: 8,
    backgroundColor: '#ffffff',
    padding: 14,
  },
  cardTitle: {
    color: '#2f3a46',
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'right',
  },
  text: {
    color: '#5f6b7a',
    textAlign: 'right',
  },
  button: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    backgroundColor: '#1f6f5b',
    paddingHorizontal: 12,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '800',
  },
  secondaryButton: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#cbd3dc',
    borderRadius: 6,
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
  },
  secondaryButtonText: {
    color: '#2f3a46',
    fontWeight: '800',
  },
});
