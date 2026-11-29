import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';

// Reusable white "Continue with ..." button.
// Props: title, iconText, iconColor, iconBg, onPress
const SocialButton = ({ title, iconText, iconColor, iconBg = 'transparent', onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.7}>
    <View style={[styles.iconCircle, { backgroundColor: iconBg }]}>
      <Text style={[styles.iconText, { color: iconColor }]}>{iconText}</Text>
    </View>
    <Text style={styles.text}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 48,
    borderWidth: 1,
    borderColor: '#EFF0F6',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    marginBottom: 14,
  },
  iconCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  iconText: { fontSize: 15, fontWeight: 'bold' },
  text: { fontSize: 14, fontWeight: '600', color: '#1A1C1E' },
});

export default SocialButton;
