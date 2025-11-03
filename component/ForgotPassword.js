// ForgotPasswordScreen.js
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Platform,
} from 'react-native';

const { width } = Dimensions.get('window');
const MODAL_WIDTH = Math.min(360, width - 48); // matches screenshot proportions

export default function ForgotPassword({ navigation }) {
  const [email, setEmail] = useState('');

  const onReset = () => {
    // TODO: wire to your reset API / navigation
    console.log('Reset password for', email);
    navigation.navigate('VerificationPage')
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* --- Background: replace this asset with a screenshot/image of your Signin page --- */}
      <ImageBackground
        source={require('../component/assets/Sign_in.png')} // <-- put your login-screen image here
        style={styles.bg}
        resizeMode="cover"
        // blurRadius on android needs lower values to match iOS; adjust if required
        blurRadius={Platform.OS === 'android' ? 6 : 12}
      >
        {/* dim overlay to match the darker bottom of screenshot */}
        <View style={styles.bgOverlay} />

        {/* Place Header here if you want it visible under the blur */}
        {/* <Header /> */}

        <View style={styles.centerWrap}>
          <View style={styles.modal}>
            {/* small orange circular close button (overlapping) */}
            <TouchableOpacity
              style={styles.modalCloseCircle}
              activeOpacity={0.85}
              onPress={() => navigation?.goBack && navigation.goBack()}
            >
              <Text style={styles.modalCloseX}>✕</Text>
            </TouchableOpacity>

            {/* Title (two lines) */}
            <Text style={styles.title}>
              <Text style={styles.titleStrong}>Forgot Password</Text>
            </Text>

            {/* Pill input */}
            <View style={styles.inputWrap}>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your account email"
                placeholderTextColor="#CFCFCF"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            {/* Reset button */}
            <TouchableOpacity style={styles.resetBtn} activeOpacity={0.85} onPress={onReset}>
              <Text style={styles.resetBtnText}>Reset Password</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Place bottom nav here if needed */}
        {/* <BottomNav /> */}
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },

  // full-screen blurred background
  bg: {
    flex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bgOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)', // subtle darkening like screenshot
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
    borderRadius: 22,
    paddingVertical: 28,
    paddingHorizontal: 22,
    alignItems: 'center',
    // shadow / elevation tuned to match mock
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 18,
    elevation: 10,
  },

  // orange circular close button that sits slightly outside the modal top-right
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
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
    lineHeight: 30,
    marginBottom: 18,
  },
  titleStrong: {
    fontWeight: '800',
  },

  inputWrap: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 18,
  },
  input: {
    width: '100%',
    height: 46,
    backgroundColor: '#F2F2F2',
    borderRadius: 24,
    paddingHorizontal: 20,
    fontSize: 14,
    color: '#333',
    textAlign: 'left',
  },

  resetBtn: {
    width: '68%',
    paddingVertical: 12,
    borderRadius: 24,
    backgroundColor: '#FF6E5A',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 8,
  },
  resetBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
});
