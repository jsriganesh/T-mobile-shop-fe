import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { COLORS } from '@/constants/colors';
import { SPACING } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons'; // Import Ionicons for the eye icon
import Constants from 'expo-constants';
import { AppName } from '@/constants/common';
import Footer from '../components/footer/footer';

export default function Dashboard() {
  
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

<Footer/>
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