import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { COLORS } from '@/constants/colors';
import { SPACING } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons'; // Import Ionicons for the eye icon
import Constants from 'expo-constants';
import { AppName } from '@/constants/common';

export default function Login() {
  const [username, setUsername] = useState('testuser');
  const [password, setPassword] = useState('test123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = () => {
    if (!username || !password) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    setLoading(true);

    // Mock authentication
    setTimeout(() => {
      setLoading(false);
      router.push('/dashboard'); // Navigate to Dashboard
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          {/* Replace with a suitable icon */}
          <Text style={styles.icon}>📱</Text>
        </View>
        <Text style={styles.appName}>{Constants.expoConfig?.name ?? AppName}</Text>
        <Text style={styles.subtitle}>Manage your mobile transactions with ease.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Welcome Back!</Text>
        <Text style={styles.description}>Login to your admin account</Text>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Username</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your username"
            placeholderTextColor={COLORS.placeholder}
            value={username}
            onChangeText={setUsername}
          />
        </View>

        <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
                <TextInput
                style={[styles.input, styles.fullWidthInput]} // Add full width styling
                placeholder="Enter your password"
                placeholderTextColor={COLORS.placeholder}
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                    name={showPassword ? 'eye-off' : 'eye'} // Toggle between eye and eye-off icons
                    size={20}
                    color={COLORS.primaryBlue}
                />
                </TouchableOpacity>
            </View>
            </View>
        <View style={styles.options}>
          <TouchableOpacity>
            <Text style={styles.rememberMe}>Remember Me</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.forgotPassword}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.loginButton, loading && styles.loginButtonDisabled]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.loginButtonText}>Login</Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          <Text style={styles.lockIcon}>🔒</Text> Secure Admin Access
        </Text>
        <Text style={styles.version}>Version {Constants.expoConfig?.version }</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.screenBackground,
    paddingHorizontal: SPACING.four,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: SPACING.five,
  },
  iconContainer: {
    width: 76,
    height: 76,
    backgroundColor: COLORS.lightBlue,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.two,
  },
  icon: {
    fontSize: 36,
  },
  appName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORS.primaryText,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.secondaryText,
    marginTop: SPACING.one,
  },
  card: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    padding: SPACING.four,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.primaryText,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primaryText,
    marginBottom: SPACING.two,
  },
  description: {
    fontSize: 14,
    color: COLORS.secondaryText,
    marginBottom: SPACING.three,
  },
  error: {
    color: COLORS.error,
    fontSize: 14,
    marginBottom: SPACING.two,
  },
  inputContainer: {
    marginBottom: SPACING.three,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primaryText,
    marginBottom: SPACING.one,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: SPACING.two,
    backgroundColor: COLORS.white,
    color: COLORS.primaryText,
  },
//   passwordContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
  togglePassword: {
    color: COLORS.primaryBlue,
    fontSize: 14,
    fontWeight: '600',
  },
  options: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.three,
  },
  rememberMe: {
    color: COLORS.disableText,
    fontSize: 14,
  },
  forgotPassword: {
    color: COLORS.disableText,
    fontSize: 14,
  },
  loginButton: {
    height: 54,
    backgroundColor: COLORS.primaryBlue,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonDisabled: {
    backgroundColor: COLORS.primaryDark,
  },
  loginButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    marginBottom: SPACING.four,
  },
  footerText: {
    color: COLORS.secondaryText,
    fontSize: 12,
  },
  lockIcon: {
    fontSize: 12,
  },
  version: {
    color: COLORS.secondaryText,
    fontSize: 12,
    marginTop: SPACING.one,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: SPACING.two,
    backgroundColor: COLORS.white,
  },
  fullWidthInput: {
    flex: 1, // Make the input take the full width
    height: 52,
    color: COLORS.primaryText,
    borderWidth: 0,
  },

});