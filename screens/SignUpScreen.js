import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';

// Props: onRegister(user) -> returns true if saved, goToLogin()
const SignUpScreen = ({ onRegister, goToLogin }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    if (!fullName.trim() || !email.trim() || !password) {
      Alert.alert('Error', 'Please fill Full Name, Email and Password');
      return;
    }

    const newUser = {
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      password: password,
      dob: dob.trim(),
      phone: phone.trim(),
    };

    const saved = onRegister(newUser);
    if (saved) {
      setFullName('');
      setEmail('');
      setDob('');
      setPhone('');
      setPassword('');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <TouchableOpacity onPress={goToLogin} style={styles.back}>
        <Text style={styles.backText}>←</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Sign up</Text>
      <Text style={styles.subtitle}>Create an account to continue!</Text>

      <InputField label="Full Name" placeholder="Lois Becket" value={fullName} onChangeText={setFullName} />

      <InputField
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <InputField
        label="Birth of date"
        placeholder="18/03/2024"
        value={dob}
        onChangeText={setDob}
        keyboardType="numbers-and-punctuation"
        rightIcon="📅"
      />

      <InputField
        label="Phone Number"
        placeholder="(454) 726-0592"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        leftElement={<Text style={styles.flag}>🇬🇪 ⌄</Text>}
      />

      <InputField
        label="Set Password"
        placeholder="*******"
        value={password}
        onChangeText={setPassword}
        secure={true}
      />

      <PrimaryButton title="Register" onPress={handleRegister} />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <TouchableOpacity onPress={goToLogin}>
          <Text style={styles.link}>Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 30, backgroundColor: '#FFFFFF', flexGrow: 1 },
  back: { width: 30, marginBottom: 20 },
  backText: { fontSize: 24, color: '#1A1C1E' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#1A1C1E', marginBottom: 8 },
  subtitle: { fontSize: 12, color: '#6C7278', marginBottom: 24 },
  flag: { fontSize: 14, color: '#6C7278' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 28 },
  footerText: { fontSize: 12, color: '#6C7278' },
  link: { fontSize: 12, color: '#4D81E7', fontWeight: '600' },
});

export default SignUpScreen;
