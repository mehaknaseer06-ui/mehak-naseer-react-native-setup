import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Alert } from 'react-native';
import SignUpScreen from './screens/SignUpScreen';
import LoginScreen from './screens/LoginScreen';

// No navigation library: we switch screens with a state variable.
const App = () => {
  const [screen, setScreen] = useState('signup'); // first screen = Sign Up
  const [users, setUsers] = useState<any[]>([]); // array of user objects

  // Called when "Register" is pressed
  const handleRegister = (newUser: any) => {
    const exists = users.some((u: any) => u.email === newUser.email);
    if (exists) {
      Alert.alert('Error', 'This email is already registered');
      return false;
    }
    setUsers([...users, newUser]);
    Alert.alert('Success', 'Account created. Please log in.');
    setScreen('login');
    return true;
  };

  // Called when "Log In" is pressed
  const handleLogin = (email: string, password: string) => {
    const found = users.find(
      (u: any) => u.email === email.trim().toLowerCase() && u.password === password,
    );
    if (found) {
      Alert.alert('Success', 'User login successfully');
    } else {
      Alert.alert('Error', 'User not found');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      {screen === 'signup' ? (
        <SignUpScreen onRegister={handleRegister} goToLogin={() => setScreen('login')} />
      ) : (
        <LoginScreen onLogin={handleLogin} goToSignUp={() => setScreen('signup')} />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
});

export default App;
