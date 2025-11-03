// import React from 'react';
// import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';
// import Icon from 'react-native-vector-icons/FontAwesome'; // Importing vector icons for Facebook and Email

// const { width } = Dimensions.get('window');

// const Signup = ({ navigation }) => {
//     return (
//         <View style={styles.container}>
//             <Image
//                 source={require('./assets/logo_mock.png')} // Replace with your actual logo image path
//                 style={styles.logo}
//             />
//             <Text style={styles.heading}>Sign Up</Text>

//             <TextInput
//                 style={styles.input}
//                 placeholder="Name"
//                 placeholderTextColor="#A1A1A1"
//             />
//             <TextInput
//                 style={styles.input}
//                 placeholder="Email"
//                 placeholderTextColor="#A1A1A1"
//                 keyboardType="email-address"
//             />
//             <TextInput
//                 style={styles.input}
//                 placeholder="Password"
//                 placeholderTextColor="#A1A1A1"
//                 secureTextEntry
//             />
//             <TextInput
//                 style={styles.input}
//                 placeholder="Confirm Password"
//                 placeholderTextColor="#A1A1A1"
//                 secureTextEntry
//             />

//             <TouchableOpacity style={styles.button}>
//                 <Text style={styles.buttonText}>Never Hungry Again!</Text>
//             </TouchableOpacity>

//             <Text style={styles.orText}>or Sign Up with</Text>

//             {/* Social Icons with Vector Icons */}
//             <View style={styles.socialIcons}>
//                 <TouchableOpacity style={styles.icon}>
//                     <Icon name="facebook" size={24} color="#1877F2" />
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.icon}>
//                     <Icon name="envelope" size={24} color="#D44638" />
//                 </TouchableOpacity>
//             </View>

//             {/* Sign In Option */}
//             <View style={styles.signInContainer}>
//                 <Text style={styles.signInText}>Already have an account?</Text>
//                 <TouchableOpacity onPress={() => {
//                     navigation.navigate('SignIn')
//                 }}>
//                     <Text style={styles.signInLink}> Sign In</Text>
//                 </TouchableOpacity>
//             </View>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#F7F7F7',
//         justifyContent: 'center',
//         alignItems: 'center',
//         paddingHorizontal: 20,
//     },
//     logo: {
//         width: width * 0.8,
//         height: 100,
//         resizeMode: 'contain',
//         marginBottom: 30,
//     },
//     heading: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         color: '#FF7043',
//         marginBottom: 30,
//     },
//     input: {
//         width: width * 0.9,
//         height: 50,
//         borderColor: '#A1A1A1',
//         borderWidth: 1,
//         borderRadius: 25,
//         paddingLeft: 20,
//         marginBottom: 15,
//         fontSize: 16,
//         color: '#000',
//     },
//     button: {
//         width: width * 0.9,
//         height: 50,
//         backgroundColor: '#FF7043',
//         justifyContent: 'center',
//         alignItems: 'center',
//         borderRadius: 25,
//         marginBottom: 20,
//     },
//     buttonText: {
//         color: '#fff',
//         fontSize: 18,
//         fontWeight: 'bold',
//     },
//     orText: {
//         fontSize: 14,
//         color: '#A1A1A1',
//         marginBottom: 20,
//     },
//     socialIcons: {
//         flexDirection: 'row',
//         justifyContent: 'center',
//         width: width * 0.9,
//     },
//     icon: {
//         marginHorizontal: 15,
//         padding: 10,
//         backgroundColor: '#fff',
//         borderRadius: 25,
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.1,
//         shadowRadius: 2,
//     },
//     socialIcon: {
//         width: 30,
//         height: 30,
//         resizeMode: 'contain',
//     },
//     signInContainer: {
//         flexDirection: 'row',
//         marginTop: 15,
//     },
//     signInText: {
//         fontSize: 14,
//         color: '#A1A1A1',
//     },
//     signInLink: {
//         fontSize: 14,
//         color: '#FF7043',
//         fontWeight: 'bold',
//     },
// });

// export default Signup;










import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

const Signup = ({ navigation }) => {
  const [name, setname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        'https://fooddelievery-backend.onrender.com/api/auth/register',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password }),
        }
      );

      const data = await res.json();
      setLoading(false);

      if (res.ok) {
        Alert.alert('Success', 'Registration successful! You can login now.');
        navigation.navigate('Signin');
      } else {
        Alert.alert('Error', data.message || 'Registration failed');
        console.log('error ' , data.message)
      }
    } catch (err) {
      setLoading(false);
      Alert.alert('Error', err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('./assets/logo_mock.png')}
        style={styles.logo}
      />
      <Text style={styles.heading}>Sign Up</Text>

      <TextInput
        style={styles.input}
        placeholder="Name"
        placeholderTextColor="#A1A1A1"
        value={name}
        onChangeText={setname}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#A1A1A1"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#A1A1A1"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TextInput
        style={styles.input}
        placeholder="Confirm Password"
        placeholderTextColor="#A1A1A1"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>
          {loading ? 'Registering...' : 'Never Hungry Again!'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.orText}>or Sign Up with</Text>
      <View style={styles.socialIcons}>
        <TouchableOpacity style={styles.icon}>
          <Icon name="facebook" size={24} color="#1877F2" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.icon}>
          <Icon name="envelope" size={24} color="#D44638" />
        </TouchableOpacity>
      </View>

      <View style={styles.signInContainer}>
        <Text style={styles.signInText}>Already have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Signin')}>
          <Text style={styles.signInLink}> Sign In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F7F7', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  logo: { width: width * 0.8, height: 100, resizeMode: 'contain', marginBottom: 30 },
  heading: { fontSize: 24, fontWeight: 'bold', color: '#FF7043', marginBottom: 30 },
  input: { width: width * 0.9, height: 50, borderColor: '#A1A1A1', borderWidth: 1, borderRadius: 25, paddingLeft: 20, marginBottom: 15, fontSize: 16, color: '#000' },
  button: { width: width * 0.9, height: 50, backgroundColor: '#FF7043', justifyContent: 'center', alignItems: 'center', borderRadius: 25, marginBottom: 20 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  orText: { fontSize: 14, color: '#A1A1A1', marginBottom: 20 },
  socialIcons: { flexDirection: 'row', justifyContent: 'center', width: width * 0.9 },
  icon: { marginHorizontal: 15, padding: 10, backgroundColor: '#fff', borderRadius: 25, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 2 },
  signInContainer: { flexDirection: 'row', marginTop: 15 },
  signInText: { fontSize: 14, color: '#A1A1A1' },
  signInLink: { fontSize: 14, color: '#FF7043', fontWeight: 'bold' },
});

export default Signup;
