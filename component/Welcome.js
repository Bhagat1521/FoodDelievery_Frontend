import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { height, width } = Dimensions.get('window');

const Welcome = ({ navigation }) => {
  return (
    <LinearGradient
      colors={['#FFFFFF', '#000000']} // top white, bottom black gradient
      style={styles.container}
    >
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={require('./assets/logo_mock.png')} // put your WaraChow logo here
          style={styles.logo}
          resizeMode='contain'
        />
      </View>

      {/* Content */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>Welcome to WaraChow</Text>
        <Text style={styles.subtitle}>
          Order the best meals in Lagos and have them delivered to your doorstep
          in little or no time. Doesn’t that sound delicious???
        </Text>

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            navigation.navigate('Signin') //or any action
          }}
        >
          <Ionicons name="arrow-forward" size={24} color="#000" />
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  logo: {
    width: width * 0.6,
    height: 60,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 30,
    marginBottom: 60,
  },
  title: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '700',
    marginBottom: 15,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#FFFFFF',
    width: 250,
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Welcome;
