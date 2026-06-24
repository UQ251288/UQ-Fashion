import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function AuthScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = () => {
    if (!email || !password || (!isLogin && !name)) {
      alert('Please fill in all fields');
      return;
    }
    // Simulate successful login/signup
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {/* Back Button */}
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>

        {/* Logo and Header */}
        <View style={styles.headerContainer}>
          <Text style={[styles.logo, { color: themeColors.tint }]}>UQ-FASHION</Text>
          <Text style={[styles.subtitle, { color: themeColors.icon }]}>
            {isLogin ? 'Sign in to access your luxury closet' : 'Create an account to start your fashion journey'}
          </Text>
        </View>

        {/* Tabs */}
        <View style={[styles.tabContainer, { backgroundColor: colorScheme === 'dark' ? '#1E1E1E' : '#F2EDE4' }]}>
          <TouchableOpacity 
            onPress={() => setIsLogin(true)} 
            style={[styles.tab, isLogin && [styles.activeTab, { backgroundColor: themeColors.card }]]}
          >
            <Text style={[styles.tabText, { color: themeColors.text, fontWeight: isLogin ? '700' : '400' }]}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => setIsLogin(false)} 
            style={[styles.tab, !isLogin && [styles.activeTab, { backgroundColor: themeColors.card }]]}
          >
            <Text style={[styles.tabText, { color: themeColors.text, fontWeight: !isLogin ? '700' : '400' }]}>Register</Text>
          </TouchableOpacity>
        </View>

        {/* Form */}
        <View style={styles.formContainer}>
          {!isLogin && (
            <View style={styles.inputWrapper}>
              <Text style={[styles.label, { color: themeColors.text }]}>Full Name</Text>
              <View style={[styles.inputBox, { borderColor: themeColors.border, backgroundColor: themeColors.card }]}>
                <Ionicons name="person-outline" size={18} color={themeColors.icon} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: themeColors.text }]}
                  placeholder="e.g. Ahmad Dasuki"
                  placeholderTextColor={themeColors.icon}
                  value={name}
                  onChangeText={setName}
                />
              </View>
            </View>
          )}

          <View style={styles.inputWrapper}>
            <Text style={[styles.label, { color: themeColors.text }]}>Email Address</Text>
            <View style={[styles.inputBox, { borderColor: themeColors.border, backgroundColor: themeColors.card }]}>
              <Ionicons name="mail-outline" size={18} color={themeColors.icon} style={styles.inputIcon} />
              <TextInput
                style={[styles.input, { color: themeColors.text }]}
                placeholder="dasuki@example.com"
                placeholderTextColor={themeColors.icon}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={styles.inputWrapper}>
            <Text style={[styles.label, { color: themeColors.text }]}>Password</Text>
            <View style={[styles.inputBox, { borderColor: themeColors.border, backgroundColor: themeColors.card }]}>
              <Ionicons name="lock-closed-outline" size={18} color={themeColors.icon} style={styles.inputIcon} />
              <TextInput
                style={[styles.input, { color: themeColors.text }]}
                placeholder="••••••••"
                placeholderTextColor={themeColors.icon}
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons 
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'} 
                  size={18} 
                  color={themeColors.icon} 
                />
              </TouchableOpacity>
            </View>
          </View>

          {isLogin && (
            <TouchableOpacity style={styles.forgotBtn} onPress={() => alert('Reset link sent to email')}>
              <Text style={[styles.forgotText, { color: themeColors.tint }]}>Forgot Password?</Text>
            </TouchableOpacity>
          )}

          {/* Submit */}
          <TouchableOpacity 
            onPress={handleSubmit} 
            style={[styles.submitBtn, { backgroundColor: themeColors.tint }]}
          >
            <Text style={styles.submitBtnText}>{isLogin ? 'Sign In' : 'Create Account'}</Text>
          </TouchableOpacity>
        </View>

        {/* Social Logins */}
        <View style={styles.socialDivider}>
          <View style={[styles.dividerLine, { backgroundColor: themeColors.border }]} />
          <Text style={[styles.dividerText, { color: themeColors.icon }]}>Or connect with</Text>
          <View style={[styles.dividerLine, { backgroundColor: themeColors.border }]} />
        </View>

        <View style={styles.socialRow}>
          <TouchableOpacity style={[styles.socialBtn, { borderColor: themeColors.border, backgroundColor: themeColors.card }]} onPress={() => router.replace('/(tabs)')}>
            <Ionicons name="logo-google" size={20} color="#DB4437" />
            <Text style={[styles.socialBtnText, { color: themeColors.text }]}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.socialBtn, { borderColor: themeColors.border, backgroundColor: themeColors.card }]} onPress={() => router.replace('/(tabs)')}>
            <Ionicons name="logo-apple" size={20} color={colorScheme === 'dark' ? '#FFF' : '#000'} />
            <Text style={[styles.socialBtnText, { color: themeColors.text }]}>Apple</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 25,
    paddingTop: 15,
    paddingBottom: 40,
  },
  backBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 10,
  },
  headerContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  logo: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 3,
  },
  subtitle: {
    fontSize: 12.5,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 18,
    paddingHorizontal: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    height: 48,
    borderRadius: 24,
    marginTop: 30,
    padding: 4,
  },
  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },
  activeTab: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    fontSize: 13.5,
  },
  formContainer: {
    marginTop: 25,
  },
  inputWrapper: {
    marginBottom: 15,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 13,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    paddingVertical: 6,
  },
  forgotText: {
    fontSize: 12,
    fontWeight: '600',
  },
  submitBtn: {
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },
  submitBtnText: {
    color: '#FFF',
    fontSize: 14.5,
    fontWeight: 'bold',
  },
  socialDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 35,
    marginBottom: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: 11,
    fontWeight: '600',
    marginHorizontal: 12,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 12,
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    height: 46,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  socialBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
