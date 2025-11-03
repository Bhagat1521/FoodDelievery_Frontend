import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import { BlurView } from '@react-native-community/blur';

const FloatingLabelInput = ({ label, value, onChangeText, style, ...props }) => {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value && value.length > 0;

  return (
    <View style={[styles.inputContainer, style]}>
      <Text
        style={[
          styles.floatingLabel,
          (isFocused || hasValue) && styles.floatingLabelActive,
        ]}
      >
        {label}
      </Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      />
    </View>
  );
};

export default function CardPopUp() {
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
  });

  const handleInputChange = (field, value) => {
    // Auto-format expiry with slash
    if (field === 'expiry') {
      // remove all non-digits
      let cleaned = value.replace(/\D/g, '');
      if (cleaned.length > 4) cleaned = cleaned.slice(0, 4);

      // auto insert slash after two digits
      if (cleaned.length >= 3) {
        cleaned = cleaned.slice(0, 2) + '/' + cleaned.slice(2);
      }
      value = cleaned;
    }

    setCardDetails(prev => ({ ...prev, [field]: value }));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ImageBackground
        source={require('../component/assets/Checkout_Page.png')}
        style={styles.bg}
        resizeMode="cover"
      >
        <BlurView style={StyleSheet.absoluteFill} blurType="light" blurAmount={20} />

        <View style={styles.centerWrap}>
          <View style={styles.modal}>
            <Text style={styles.title}>Card Details</Text>

            <FloatingLabelInput
              label="Card Number"
              value={cardDetails.number}
              onChangeText={value => handleInputChange('number', value)}
              keyboardType="number-pad"
              placeholder="0000 0000 0000 0000"
            />

            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <FloatingLabelInput
                  label="Card Expiry"
                  value={cardDetails.expiry}
                  onChangeText={value => handleInputChange('expiry', value)}
                  placeholder="MM/YY"
                  keyboardType="number-pad"
                />
              </View>
              <View style={{ width: 12 }} />
              <View style={{ flex: 1 }}>
                <FloatingLabelInput
                  label="CVV"
                  value={cardDetails.cvv}
                  onChangeText={value => handleInputChange('cvv', value)}
                  placeholder="123"
                  secureTextEntry
                  keyboardType="number-pad"
                />
              </View>
            </View>

            <TouchableOpacity style={styles.payButton} activeOpacity={0.85}>
              <Text style={styles.payButtonText}>Pay Now</Text>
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modal: {
    width: '100%',
    maxWidth: 350,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FF7A59',
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  inputContainer: {
    width: '100%',
    height: 60,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    marginBottom: 20,
    paddingHorizontal: 20,
    // removed justifyContent center to avoid shrinking
  },
  floatingLabel: {
    position: 'absolute',
    left: 20,
    top: '50%',
    transform: [{ translateY: -10 }],
    fontSize: 16,
    color: '#AAA',
    backgroundColor: '#fff',
    paddingHorizontal: 4,
  },
  floatingLabelActive: {
    top: 8,
    fontSize: 12,
    color: '#FF7A59',
  },
  input: {
    width: '100%',
    height: '100%', // fixed height
    fontSize: 16,
    color: '#333',
    paddingTop: 18, // ensures text stays under floating label
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  payButton: {
    width: '100%',
    backgroundColor: '#FF7A59',
    borderRadius: 12, // <-- rectangular with small corners
    paddingVertical: 18,
    paddingHorizontal:20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
    elevation: 3,
    shadowColor: '#FF7A59',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  payButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
