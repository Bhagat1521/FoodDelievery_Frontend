import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
 

const { width } = Dimensions.get('window');
const CARD_WIDTH = Math.min(360, width - 40);

export default function NewPassword({ navigation }) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FCEFEF" />
      
      <LinearGradient
        colors={['#FFF9F9', '#FCEFEF']} // top → bottom gradient (soft pink)
        style={styles.bg}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.container}
        >
          {/* Logo */}
          <Image
            source={require('../component/assets/logo_mock.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          {/* small tagline under logo */}
          <Text style={styles.tagline}>delivering dangerously delicious baskets.....</Text>

          {/* instruction text */}
          <Text style={styles.instruction}>
            Your password must be{'\n'}at-least 8 characters long.
          </Text>

          {/* form area */}
          <View style={styles.form}>
            <TextInput
              style={styles.input}
              placeholder="Enter new password"
              placeholderTextColor="#9E9E9E"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              maxLength={40}
              returnKeyType="next"
              textAlign="center"
            />

            <TextInput
              style={styles.input}
              placeholder="Reconfirm new password"
              placeholderTextColor="#9E9E9E"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              maxLength={40}
              returnKeyType="done"
              textAlign="center"
            />

            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.submitBtn}
              onPress={() => {
                // handle submit
                console.log('New password:', password, confirmPassword);
              }}
            >
              <Text style={styles.submitBtnText}>Eat Away!</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FCEFEF',
  },

  bg: {
    flex: 1,
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  container: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  // Logo & tagline
  logo: {
    width: 180,
    height: 66,
    marginTop: 36,
  },
  tagline: {
    marginTop: 6,
    fontSize: 12,
    color: '#222',
    fontWeight: '600',
    opacity: 0.95,
    letterSpacing: 0.1,
  },

  // Instruction text block
  instruction: {
    marginTop: 34,
    textAlign: 'center',
    fontSize: 16,
    color: '#6A6A6A',
    lineHeight: 26,
    marginBottom: 26,
    paddingHorizontal: 8,
  },

  // Form (inputs + button)
  form: {
    width: CARD_WIDTH,
    alignItems: 'center',
    marginTop: 4,
  },

  input: {
    width: '100%',
    height: 56,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    paddingHorizontal: 28,
    fontSize: 15,
    color: '#333',
    marginBottom: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },

  submitBtn: {
    width: '100%',
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FF7A59',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
    shadowColor: '#FF7A59',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 6,
  },

  submitBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
