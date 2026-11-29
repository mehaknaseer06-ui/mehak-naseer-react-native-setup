import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

// Reusable input box.
// Props: label, placeholder, value, onChangeText, secure (password),
// keyboardType, rightIcon (text/emoji shown on the right), leftElement (e.g. flag)
const InputField = ({
  label,
  placeholder,
  value,
  onChangeText,
  secure = false,
  keyboardType = 'default',
  rightIcon,
  leftElement,
}) => {
  const [hidden, setHidden] = useState(secure);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.box}>
        {leftElement ? <View style={styles.left}>{leftElement}</View> : null}

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={hidden}
          keyboardType={keyboardType}
          autoCapitalize={keyboardType === 'email-address' || secure ? 'none' : 'words'}
        />

        {secure ? (
          <TouchableOpacity onPress={() => setHidden(!hidden)}>
            <Text style={styles.icon}>{hidden ? '🙈' : '👁'}</Text>
          </TouchableOpacity>
        ) : rightIcon ? (
          <Text style={styles.icon}>{rightIcon}</Text>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { marginBottom: 14 },
  label: { fontSize: 12, color: '#6C7278', marginBottom: 6 },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EDF1F3',
    borderRadius: 10,
    paddingHorizontal: 14,
    height: 48,
    backgroundColor: '#FFFFFF',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 10,
    marginRight: 10,
    borderRightWidth: 1,
    borderRightColor: '#EDF1F3',
    height: '100%',
  },
  input: { flex: 1, fontSize: 14, color: '#1A1C1E', fontWeight: '500' },
  icon: { fontSize: 15, color: '#ACB5BB', marginLeft: 8 },
});

export default InputField;
