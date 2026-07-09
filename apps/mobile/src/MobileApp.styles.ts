import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f7f8fa',
    direction: 'rtl',
  },
  content: {
    flex: 1,
    padding: 18,
  },
  tabBar: {
    flexDirection: 'row-reverse',
    borderTopWidth: 1,
    borderTopColor: '#d9dee5',
    backgroundColor: '#ffffff',
  },
  tabButton: {
    flex: 1,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 6,
  },
  activeTab: {
    backgroundColor: '#edf4f2',
  },
  tabText: {
    color: '#2f3a46',
    fontWeight: '700',
    textAlign: 'center',
  },
  placeholderText: {
    color: '#5f6b7a',
    fontSize: 18,
    textAlign: 'right',
  },
});
