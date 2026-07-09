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
  authBar: {
    minHeight: 52,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#d9dee5',
    backgroundColor: '#ffffff',
    paddingHorizontal: 14,
  },
  authText: {
    color: '#5f6b7a',
    flex: 1,
    textAlign: 'right',
  },
  signOutButton: {
    minHeight: 34,
    justifyContent: 'center',
    borderRadius: 6,
    backgroundColor: '#edf4f2',
    paddingHorizontal: 12,
  },
  signOutText: {
    color: '#1f6f5b',
    fontWeight: '800',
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
