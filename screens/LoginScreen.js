import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import SocialButton from '../components/SocialButton';

// Props: onLogin(email, password), goToSignUp()
const LoginScreen = ({ onLogin, goToSignUp }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      {/* Logo */}
      <View style={styles.logoRow}>
        <View style={styles.logoIcon}>
          <View style={styles.logoInner} />
        </View>
        <Text style={styles.logoText}>Logoipsum</Text>
      </View>

      <Text style={styles.title}>Sign in to your{'\n'}Account</Text>
      <Text style={styles.subtitle}>Enter your email and password to log in</Text>

      <InputField
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <InputField
        label="Password"
        placeholder="*******"
        value={password}
        onChangeText={setPassword}
        secure={true}
      />

      <TouchableOpacity
        style={styles.forgot}
        onPress={() => Alert.alert('Forgot Password', 'Password reset is not available yet.')}>
        <Text style={styles.link}>Forgot Password ?</Text>
      </TouchableOpacity>

      <PrimaryButton title="Log In" onPress={() => onLogin(email, password)} />

      <View style={styles.orRow}>
        <View style={styles.line} />
        <Text style={styles.orText}>Or</Text>
        <View style={styles.line} />
      </View>

      <SocialButton
        title="Continue with Google"
        iconText="G"
        iconColor="#EA4335"
        onPress={() => Alert.alert('Google', 'Google login is not available yet.')}
      />
      <SocialButton
        title="Continue with Facebook"
        iconText="f"
        iconColor="#FFFFFF"
        iconBg="#1877F2"
        onPress={() => Alert.alert('Facebook', 'Facebook login is not available yet.')}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Don't have an account? </Text>
        <TouchableOpacity onPress={goToSignUp}>
          <Text style={styles.link}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 30, backgroundColor: '#FFFFFF', flexGrow: 1 },
  logoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  logoIcon: {
    width: 22,
    height: 20,
    backgroundColor: '#375DFB',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    borderBottomLeftRadius: 11,
    borderBottomRightRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  logoInner: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#FFFFFF' },
  logoText: { fontSize: 15, fontWeight: 'bold', color: '#1A1C1E' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#1A1C1E', marginBottom: 12, lineHeight: 42 },
  subtitle: { fontSize: 12, color: '#6C7278', marginBottom: 28 },
  forgot: { alignSelf: 'flex-end', marginBottom: 14 },
  link: { fontSize: 12, color: '#4D81E7', fontWeight: '600' },
  orRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 22 },
  line: { flex: 1, height: 1, backgroundColor: '#EDF1F3' },
  orText: { marginHorizontal: 14, fontSize: 12, color: '#6C7278' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 30 },
  footerText: { fontSize: 12, color: '#6C7278' },
});

export default LoginScreen;
