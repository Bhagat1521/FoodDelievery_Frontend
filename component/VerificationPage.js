// VerificationScreen.js
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';

const { width } = Dimensions.get('window');
const MODAL_WIDTH = Math.min(380, width - 48);

export default function VerificationPage({ navigation }) {
  const [verificationCode, setVerificationCode] = useState('');

  const onResetPassword = () => {
    console.log('Verifying code and resetting password with code:', verificationCode);
    navigation.navigate('NewPassword')
  };

  const onChangeEmail = () => {
    console.log('Navigating to change email screen...');
    navigation.navigate('ForgotPassword')
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      <ImageBackground
        source={require('../component/assets/Sign_in.png')}
        style={styles.bg}
        resizeMode="cover"
        blurRadius={Platform.OS === 'android' ? 6 : 12}
      >
        <View style={styles.bgOverlay} />

        <View style={styles.centerWrap}>
          <View style={styles.modal}>
            {/* Cross button */}
            <TouchableOpacity
              style={styles.modalCloseCircle}
              activeOpacity={0.85}
              onPress={() => navigation.replace('SignIn')}
            >
              <Text style={styles.modalCloseX}>✕</Text>
            </TouchableOpacity>

            {/* Title */}
            <Text style={styles.title}>Verification Code</Text>
            <Text style={styles.subtitle}>
              A verification code has been sent to your mail.
            </Text>

            {/* Input */}
            <View style={styles.inputWrap}>
              <TextInput
                value={verificationCode}
                onChangeText={(text) => {
                  // Allow only numeric values
                  const numericText = text.replace(/[^0-9]/g, '');
                  setVerificationCode(numericText);
                }}
                placeholder="Verification Code"
                placeholderTextColor="#999"
                style={styles.input}
                textAlign="center"          // center align text
                keyboardType="numeric"      // numeric keyboard
                maxLength={6}               // optional: limit code length
              />
            </View>

            {/* Reset Button */}
            <TouchableOpacity style={styles.resetBtn} activeOpacity={0.85} onPress={onResetPassword}>
              <Text style={styles.resetBtnText}>Reset Password</Text>
            </TouchableOpacity>

            {/* Change Email */}
            <TouchableOpacity style={styles.changeEmailBtn} onPress={onChangeEmail}>
              <Text style={styles.changeEmailBtnText}>Change Email</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  bg: {
    flex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bgOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  centerWrap: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modal: {
    width: MODAL_WIDTH,
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingVertical: 40,
    paddingHorizontal: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 18,
    elevation: 10,
  },

  // Floating cross button
  modalCloseCircle: {
    position: 'absolute',
    top: -12,
    right: -12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF6E5A',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 6,
  },
  modalCloseX: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#222',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 35,
  },
  inputWrap: {
    width: '100%',
    marginBottom: 25,
  },
  input: {
    width: '100%',
    height: 55,
    backgroundColor: '#F7F7F7',
    borderRadius: 27.5,
    paddingHorizontal: 25,
    fontSize: 16,
    color: '#333',
  },
  resetBtn: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 28,
    backgroundColor: '#FF6E5A',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
    shadowColor: '#FF6E5A',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 10,
    elevation: 6,
  },
  resetBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  changeEmailBtn: {
    backgroundColor: 'transparent',
    paddingVertical: 6,
  },
  changeEmailBtnText: {
    color: '#FF6E5A',
    fontSize: 15,
    fontWeight: '600',
  },
});
