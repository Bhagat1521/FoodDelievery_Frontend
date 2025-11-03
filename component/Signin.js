// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   TextInput,
//   TouchableOpacity,
//   Dimensions,
//   Alert,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/FontAwesome';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const { width } = Dimensions.get('window');

// const Signin = ({ navigation }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async () => {
//     if (!email || !password) {
//       Alert.alert('Error', 'Please fill all fields');
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch(
//         'https://fooddelievery-backend.onrender.com/api/auth/login',
//         {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ email, password }),
//         }
//       );

//       const data = await res.json();
//       setLoading(false);

//       if (res.ok) {
//         Alert.alert('Success', `Welcome ${data.user.name}`);
//         // Store token for future API requests
//         await AsyncStorage.setItem('token', data.token);
//         navigation.navigate('App'); // Navigate to main app screen
//       } else {
//         Alert.alert('Error', data.message || 'Invalid credentials');
//       }
//     } catch (err) {
//       setLoading(false);
//       Alert.alert('Error', err.message);
//     }
//   };

//   return (
//     <LinearGradient
//       colors={['#FFF5F3', '#FFEAE6']}
//       style={styles.container}
//     >
//       <Image
//         source={require('./assets/logo_mock.png')}
//         style={styles.logo}
//         resizeMode="contain"
//       />
//       <TextInput
//         style={styles.inputEmail}
//         placeholder="Email"
//         placeholderTextColor="#999"
//         value={email}
//         onChangeText={setEmail}
//       />
//       <TextInput
//         style={styles.inputPassword}
//         placeholder="Password"
//         placeholderTextColor="#999"
//         secureTextEntry
//         value={password}
//         onChangeText={setPassword}
//       />
//       <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
//         <Text style={styles.forgotText}>Forgot Password?</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={styles.eatButton} onPress={handleLogin}>
//         <Text style={styles.eatButtonText}>
//           {loading ? 'Logging in...' : 'Eat Away!'}
//         </Text>
//       </TouchableOpacity>

//       <Text style={styles.signInWith}>Sign in with</Text>
//       <View style={styles.socialContainer}>
//         <TouchableOpacity style={styles.socialIcon}>
//           <Icon name="facebook" size={24} color="#1877F2" />
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.socialIcon}>
//           <Icon name="envelope" size={24} color="#D44638" />
//         </TouchableOpacity>
//       </View>

//       <TouchableOpacity
//         style={styles.eatMoreButton}
//         onPress={() => navigation.navigate('App')}
//       >
//         <Text style={styles.eatMoreButtonText}>Explore More!</Text>
//       </TouchableOpacity>

//       <TouchableOpacity
//         style={styles.signUpButton}
//         onPress={() => navigation.navigate('Signup')}
//       >
//         <Text style={styles.signUpText}>Sign Up</Text>
//       </TouchableOpacity>
//     </LinearGradient>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, alignItems: 'center', paddingTop: 60 },
//   logo: { width: width * 0.6, height: 70, marginBottom: 40 },
//   inputEmail: {
//     width: width * 0.8,
//     height: 50,
//     borderColor: '#FF6347',
//     borderWidth: 1,
//     borderRadius: 25,
//     paddingHorizontal: 20,
//     marginBottom: 15,
//     backgroundColor: '#FFF',
//   },
//   inputPassword: {
//     color:'#000',
//     width: width * 0.8,
//     height: 50,
//     borderRadius: 25,
//     paddingHorizontal: 20,
//     marginBottom: 10,
//     backgroundColor: '#FFF',
//   },
//   forgotText: { fontSize: 12, color: '#000', marginBottom: 25 },
//   eatButton: {
//     backgroundColor: '#FF6347',
//     width: width * 0.5,
//     height: 45,
//     borderRadius: 25,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 30,
//   },
//   eatButtonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
//   signInWith: { fontSize: 12, color: '#000', marginBottom: 15 },
//   socialContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 40,
//   },
//   socialIcon: {
//     marginHorizontal: 15,
//     backgroundColor: '#FFF',
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 2,
//   },
//   eatMoreButton: {
//     backgroundColor: '#d94828ff',
//     width: width * 0.6,
//     height: 45,
//     borderRadius: 25,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 30,
//   },
//   eatMoreButtonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
//   signUpButton: {
//     backgroundColor: '#FF6347',
//     width: width,
//     height: 60,
//     borderTopLeftRadius: 30,
//     borderTopRightRadius: 30,
//     justifyContent: 'center',
//     alignItems: 'center',
//     position: 'absolute',
//     bottom: 0,
//   },
//   signUpText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
// });

// export default Signin;








// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   TextInput,
//   TouchableOpacity,
//   Dimensions,
//   Alert,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/FontAwesome';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const { width } = Dimensions.get('window');

// const Signin = ({ navigation }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);

//   // Check if user is already logged in
//   useEffect(() => {
//     const checkLogin = async () => {
//       const token = await AsyncStorage.getItem('token');
//       if (token) {
//         navigation.replace('App'); // Navigate directly to home/main
//       }
//     };
//     checkLogin();
//   }, []);

//   const handleLogin = async () => {
//     if (!email || !password) {
//       Alert.alert('Error', 'Please fill all fields');
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch(
//         'https://fooddelievery-backend.onrender.com/api/auth/login',
//         {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ email, password }),
//         }
//       );

//       const data = await res.json();
//       setLoading(false);

//       if (res.ok) {
//         await AsyncStorage.setItem('token', data.token); // Store token
//         setEmail(''); // Clear fields
//         setPassword('');
//         Alert.alert('Success', `Welcome ${data.user.name}`);
//         navigation.replace('App'); // Replace so back button won't return here
//       } else {
//         Alert.alert('Error', data.message || 'Invalid credentials');
//       }
//     } catch (err) {
//       setLoading(false);
//       Alert.alert('Error', err.message);
//     }
//   };

//   return (
//     <LinearGradient colors={['#FFF5F3', '#FFEAE6']} style={styles.container}>
//       <Image
//         source={require('./assets/logo_mock.png')}
//         style={styles.logo}
//         resizeMode="contain"
//       />
//       <TextInput
//         style={styles.inputEmail}
//         placeholder="Email"
//         placeholderTextColor="#999"
//         value={email}
//         onChangeText={setEmail}
//       />
//       <TextInput
//         style={styles.inputPassword}
//         placeholder="Password"
//         placeholderTextColor="#999"
//         secureTextEntry
//         value={password}
//         onChangeText={setPassword}
//       />
//       <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
//         <Text style={styles.forgotText}>Forgot Password?</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={styles.eatButton} onPress={handleLogin}>
//         <Text style={styles.eatButtonText}>
//           {loading ? 'Logging in...' : 'Eat Away!'}
//         </Text>
//       </TouchableOpacity>

//       <Text style={styles.signInWith}>Sign in with</Text>
//       <View style={styles.socialContainer}>
//         <TouchableOpacity style={styles.socialIcon}>
//           <Icon name="facebook" size={24} color="#1877F2" />
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.socialIcon}>
//           <Icon name="envelope" size={24} color="#D44638" />
//         </TouchableOpacity>
//       </View>

//       <TouchableOpacity
//         style={styles.eatMoreButton}
//         onPress={() => navigation.navigate('App')}
//       >
//         <Text style={styles.eatMoreButtonText}>Explore More!</Text>
//       </TouchableOpacity>

//       <TouchableOpacity
//         style={styles.signUpButton}
//         onPress={() => navigation.navigate('Signup')}
//       >
//         <Text style={styles.signUpText}>Sign Up</Text>
//       </TouchableOpacity>
//     </LinearGradient>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, alignItems: 'center', paddingTop: 60 },
//   logo: { width: width * 0.6, height: 70, marginBottom: 40 },
//   inputEmail: {
//     width: width * 0.8,
//     height: 50,
//     borderColor: '#FF6347',
//     borderWidth: 1,
//     borderRadius: 25,
//     paddingHorizontal: 20,
//     marginBottom: 15,
//     backgroundColor: '#FFF',
//   },
//   inputPassword: {
//     color:'#000',
//     width: width * 0.8,
//     height: 50,
//     borderRadius: 25,
//     paddingHorizontal: 20,
//     marginBottom: 10,
//     backgroundColor: '#FFF',
//   },
//   forgotText: { fontSize: 12, color: '#000', marginBottom: 25 },
//   eatButton: {
//     backgroundColor: '#FF6347',
//     width: width * 0.5,
//     height: 45,
//     borderRadius: 25,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 30,
//   },
//   eatButtonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
//   signInWith: { fontSize: 12, color: '#000', marginBottom: 15 },
//   socialContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 40,
//   },
//   socialIcon: {
//     marginHorizontal: 15,
//     backgroundColor: '#FFF',
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 2,
//   },
//   eatMoreButton: {
//     backgroundColor: '#d94828ff',
//     width: width * 0.6,
//     height: 45,
//     borderRadius: 25,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 30,
//   },
//   eatMoreButtonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
//   signUpButton: {
//     backgroundColor: '#FF6347',
//     width: width,
//     height: 60,
//     borderTopLeftRadius: 30,
//     borderTopRightRadius: 30,
//     justifyContent: 'center',
//     alignItems: 'center',
//     position: 'absolute',
//     bottom: 0,
//   },
//   signUpText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
// });

// export default Signin;












import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  Dimensions,
  Alert,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useAuth } from '../App'; // Auth Context

const { width } = Dimensions.get('window');
const API_URL = 'https://fooddelievery-backend.onrender.com/api/auth/login';

const Signin = ({ navigation }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // 🔒 Helper: fetch with timeout
  const fetchWithTimeout = (url, options, timeout = 10000) => {
    return Promise.race([
      fetch(url, options),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Server taking too long to respond')), timeout)
      ),
    ]);
  };

  const handleLogin = async () => {
    if (loading) return; // prevent multiple taps
    if (!email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    setLoading(true);

    try {
      // 🕐 Step 1: Try API call with timeout
      const res = await fetchWithTimeout(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        login(data.token);
        console.log('token:', data.token);
        setEmail('');
        setPassword('');
        Alert.alert('Success', `Welcome back, ${data.user?.name || 'User'}!`);
      } else {
        Alert.alert('Error', data.message || 'Invalid credentials');
      }
    } catch (err) {
      // 💤 Step 2: Handle sleeping Render server
      if (err.message.includes('taking too long')) {
        Alert.alert(
          'Please wait',
          'Waking up server... This may take 15–30 seconds.',
          [{ text: 'OK' }]
        );
        try {
          // 🕐 Retry once after short delay
          setTimeout(async () => {
            try {
              const retryRes = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
              });
              const retryData = await retryRes.json();
              if (retryRes.ok) {
                login(retryData.token);
                Alert.alert('Success', `Welcome ${retryData.user?.name || 'User'}!`);
              } else {
                Alert.alert('Error', retryData.message || 'Invalid credentials');
              }
            } catch (retryErr) {
              Alert.alert('Error', retryErr.message);
            } finally {
              setLoading(false);
            }
          }, 4000);
          return;
        } catch (retryErr) {
          Alert.alert('Error', 'Server still waking up, try again in a moment.');
        }
      } else {
        Alert.alert('Error', err.message);
      }
    } finally {
      // 🧘 Always reset loading
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#FFF5F3', '#FFEAE6']} style={styles.container}>
      <Image
        source={require('./assets/logo_mock.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#999"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.eatButton, loading && { opacity: 0.6 }]}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.eatButtonText}>Eat Away!</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.signInWith}>Sign in with</Text>

      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialIcon}>
          <Icon name="facebook" size={24} color="#1877F2" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialIcon}>
          <Icon name="envelope" size={24} color="#D44638" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.eatMoreButton}
        onPress={() => login(null)} // explore mode
      >
        <Text style={styles.eatMoreButtonText}>Explore More!</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.signUpButton}
        onPress={() => navigation.navigate('Signup')}
      >
        <Text style={styles.signUpText}>Sign Up</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 60 },
  logo: { width: width * 0.6, height: 70, marginBottom: 40 },
  input: {
    width: width * 0.8,
    height: 50,
    borderColor: '#FF6347',
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 20,
    marginBottom: 15,
    backgroundColor: '#FFF',
    color: '#000',
  },
  forgotText: { fontSize: 12, color: '#000', marginBottom: 25 },
  eatButton: {
    backgroundColor: '#FF6347',
    width: width * 0.5,
    height: 45,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  eatButtonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  signInWith: { fontSize: 12, color: '#000', marginBottom: 15 },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  socialIcon: {
    marginHorizontal: 15,
    backgroundColor: '#FFF',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  eatMoreButton: {
    backgroundColor: '#d94828ff',
    width: width * 0.6,
    height: 45,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  eatMoreButtonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  signUpButton: {
    backgroundColor: '#FF6347',
    width: width,
    height: 60,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
  },
  signUpText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
});

export default Signin;
