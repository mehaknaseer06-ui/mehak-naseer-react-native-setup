import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

// Reusable blue button. Props: title, onPress
const PrimaryButton = ({ title, onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.8}>
    <Text style={styles.text}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#1D61E7',
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    elevation: 3,
    shadowColor: '#253EA7',
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  text: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
});

export default PrimaryButton;
