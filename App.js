// // App.js (Refactored)
// import React from 'react';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { NavigationContainer } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';
// import { createDrawerNavigator } from '@react-navigation/drawer';

// // ... (keep all your component imports here)
// import Welcome from './component/Welcome';
// import Signin from './component/Signin';
// import Signup from './component/Signup';
// import MainScreen from './component/MainScreen';
// import MainDishes from './component/MainDishes';
// import CartScreen from './component/CartScreen'
// import BestSellers from './component/BestSellers';
// import FriedRice from './component/MainDish/FriedRice';
// import JollofRice from './component/MainDish/JollofRice';
// import WhiteRice from './component/MainDish/WhiteRice';
// import PastaRigatoni from './component/MainDish/PastaRigatoni';
// import Amala from './component/MainDish/Amala';
// import ButterFlyPasta from './component/MainDish/ButterFlyPasta';
// import BeefBurger from './component/BestSeller/BeefBurger';
// import Shawarma from './component/BestSeller/Shawarma';
// import Pizza from './component/BestSeller/Pizza';
// import CheesyBread from './component/BestSeller/CheesyBread';
// import JollofSpaghetti from './component/BestSeller/JollofSpaghetti';
// import DiscountedOffers from './component/Offers/DiscountedOffers';
// import ForgotPassword from './component/ForgotPassword';
// import { CartProvider } from './component/CartContext';
// import CheckoutScreen from './component/CheckoutScreen'
// import PaymentScreen from './component/PaymentScreen'
// import CardPopUp from './component/CardPopUp'
// import MealPlan from './component/MealPlan'

// const Stack = createStackNavigator();
// const Drawer = createDrawerNavigator();

// // 1. Authentication Flow Stack
// function AuthStack() {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="Welcome" component={Welcome} />
//       <Stack.Screen name="SignIn" component={Signin} />
//       <Stack.Screen name="Signup" component={Signup} />
//       <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
//     </Stack.Navigator>
//   );
// }

// // 2. Main Content Flow Stack
// function MainStack() {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="MainScreen" component={MainScreen} />
//       <Stack.Screen name="MainDishes" component={MainDishes} />
//       <Stack.Screen name='CartScreen' component={CartScreen} />
//       <Stack.Screen name="BestSellers" component={BestSellers} />
//       <Stack.Screen name="DiscountedOffers" component={DiscountedOffers} />
//       <Stack.Screen name="FriedRice" component={FriedRice} />
//       <Stack.Screen name="JollofRice" component={JollofRice} />
//       <Stack.Screen name="WhiteRice" component={WhiteRice} />
//       <Stack.Screen name="PastaRigatoni" component={PastaRigatoni} />
//       <Stack.Screen name="Amala" component={Amala} />
//       <Stack.Screen name="ButterFlyPasta" component={ButterFlyPasta} />
//       <Stack.Screen name="BeefBurger" component={BeefBurger} />
//       <Stack.Screen name="Shawarma" component={Shawarma} />
//       <Stack.Screen name="Pizza" component={Pizza} />
//       <Stack.Screen name="CheesyBread" component={CheesyBread} />
//       <Stack.Screen name="JollofSpaghetti" component={JollofSpaghetti} />
//       <Stack.Screen name='CheckoutScreen' component={CheckoutScreen} />
//       <Stack.Screen name='PaymentScreen' component={PaymentScreen} />
//       <Stack.Screen name='CardPopUp' component={CardPopUp} />
//       <Stack.Screen name="MealPlan" component={MealPlan} options={{ presentation: 'modal', headerShown: false }} />

//     </Stack.Navigator>
//   );
// }

// // 3. Drawer Navigator (Nesting the MainStack)
// function AppDrawer() {
//   return (
//     <Drawer.Navigator
//       screenOptions={{
//         headerShown: false,
//         drawerActiveTintColor: '#fff',
//         drawerInactiveTintColor: '#fff',
//         drawerStyle: { backgroundColor: '#F97B63', width: 250 },
//         drawerLabelStyle: { fontSize: 15, marginLeft: -10 },
//       }}
//     >
//       <Drawer.Screen name="Home" component={MainStack} />
//       <Drawer.Screen name="Profile" component={MainScreen} />
//       <Drawer.Screen name="Wishlist" component={MainScreen} />
//       <Drawer.Screen name="Orders" component={CheckoutScreen} />
//       <Drawer.Screen name="Payment Methods" component={PaymentScreen} />
//     </Drawer.Navigator>
//   );
// }

// // 4. Root Navigator
// export default function App() {
//   return (
//     <SafeAreaProvider>
//       <CartProvider>
//         <NavigationContainer>
//           <Stack.Navigator screenOptions={{ headerShown: false }}>
//             <Stack.Screen name="Auth" component={AuthStack} />
//             <Stack.Screen name="App" component={AppDrawer} />
//           </Stack.Navigator>
//         </NavigationContainer>

//       </CartProvider>

//     </SafeAreaProvider>
//   );
// }




// import React from 'react';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { NavigationContainer } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';
// import { createDrawerNavigator } from '@react-navigation/drawer';

// // --- Component Imports ---
// import Welcome from './component/Welcome';
// import Signin from './component/Signin';
// import Signup from './component/Signup';
// import MainScreen from './component/MainScreen';
// import MainDishes from './component/MainDishes';
// import CartScreen from './component/CartScreen';
// import BestSellers from './component/BestSellers';
// import FriedRice from './component/MainDish/FriedRice';
// import JollofRice from './component/MainDish/JollofRice';
// import WhiteRice from './component/MainDish/WhiteRice';
// import PastaRigatoni from './component/MainDish/PastaRigatoni';
// import Amala from './component/MainDish/Amala';
// import ButterFlyPasta from './component/MainDish/ButterFlyPasta';
// import BeefBurger from './component/BestSeller/BeefBurger';
// import Shawarma from './component/BestSeller/Shawarma';
// import Pizza from './component/BestSeller/Pizza';
// import CheesyBread from './component/BestSeller/CheesyBread';
// import JollofSpaghetti from './component/BestSeller/JollofSpaghetti';
// import DiscountedOffers from './component/Offers/DiscountedOffers';
// import ForgotPassword from './component/ForgotPassword';
// import { CartProvider } from './component/CartContext';
// import CheckoutScreen from './component/CheckoutScreen';
// import PaymentScreen from './component/PaymentScreen';
// import CardPopUp from './component/CardPopUp';
// import MealPlan from './component/MealPlan';
// import { WishlistProvider } from './component/WishlistContext';
// import WishList from './component/WishList'

// const Stack = createStackNavigator();
// const Drawer = createDrawerNavigator();

// // --------------------- Auth Stack ---------------------
// function AuthStack() {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="Welcome" component={Welcome} />
//       <Stack.Screen name="SignIn" component={Signin} />
//       <Stack.Screen name="Signup" component={Signup} />
//       <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
//     </Stack.Navigator>
//   );
// }

// // --------------------- Main Stack ---------------------
// function MainStack() {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="MainScreen" component={MainScreen} />
//       <Stack.Screen name="MainDishes" component={MainDishes} />
//       <Stack.Screen name="CartScreen" component={CartScreen} />
//       <Stack.Screen name="BestSellers" component={BestSellers} />
//       <Stack.Screen name="DiscountedOffers" component={DiscountedOffers} />
//       <Stack.Screen name="FriedRice" component={FriedRice} />
//       <Stack.Screen name="JollofRice" component={JollofRice} />
//       <Stack.Screen name="WhiteRice" component={WhiteRice} />
//       <Stack.Screen name="PastaRigatoni" component={PastaRigatoni} />
//       <Stack.Screen name="Amala" component={Amala} />
//       <Stack.Screen name="ButterFlyPasta" component={ButterFlyPasta} />
//       <Stack.Screen name="BeefBurger" component={BeefBurger} />
//       <Stack.Screen name="Shawarma" component={Shawarma} />
//       <Stack.Screen name="Pizza" component={Pizza} />
//       <Stack.Screen name="CheesyBread" component={CheesyBread} />
//       <Stack.Screen name="JollofSpaghetti" component={JollofSpaghetti} />
//       <Stack.Screen name="CheckoutScreen" component={CheckoutScreen} />
//       <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
//       <Stack.Screen name="CardPopUp" component={CardPopUp} />
//       {/* ✅ MealPlan added as a Stack.Screen with modal presentation */}
//       <Stack.Screen
//         name="MealPlan"
//         component={MealPlan}
//         options={{ presentation: 'modal', headerShown: false }}
//       />
//     </Stack.Navigator>
//   );
// }

// // --------------------- Drawer Navigator ---------------------
// function AppDrawer() {
//   return (
//     <Drawer.Navigator
//       screenOptions={{
//         headerShown: false,
//         drawerActiveTintColor: '#fff',
//         drawerInactiveTintColor: '#fff',
//         drawerStyle: { backgroundColor: '#F97B63', width: 250 },
//         drawerLabelStyle: { fontSize: 15, marginLeft: -10 },
//       }}
//     >
//       <Drawer.Screen name="Home" component={MainStack} />
//       <Drawer.Screen name="Profile" component={MainScreen} />
//       <Drawer.Screen name="Wishlist" component={WishList} />
//       <Drawer.Screen name="Orders" component={CheckoutScreen} />
//       <Drawer.Screen name="Payment Methods" component={PaymentScreen} />
//     </Drawer.Navigator>
//   );
// }

// // --------------------- Root App ---------------------
// export default function App() {
//   return (
//     <SafeAreaProvider>
//       <CartProvider>
//         <WishlistProvider>
//           <NavigationContainer>
//             <Stack.Navigator screenOptions={{ headerShown: false }}>
//               <Stack.Screen name="Auth" component={AuthStack} />
//               <Stack.Screen name="App" component={AppDrawer} />
//             </Stack.Navigator>
//           </NavigationContainer>
//         </WishlistProvider>

//       </CartProvider>
//     </SafeAreaProvider>
//   );
// }















import React, { useState, useEffect, createContext, useContext } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import { View, ActivityIndicator, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ------------------ Component Imports ------------------
import Welcome from './component/Welcome';
import Signin from './component/Signin';
import Signup from './component/Signup';
import MainScreen from './component/MainScreen';
import MainDishes from './component/MainDishes';
import CartScreen from './component/CartScreen';
import BestSellers from './component/BestSellers';
import FriedRice from './component/MainDish/FriedRice';
import JollofRice from './component/MainDish/JollofRice';
import WhiteRice from './component/MainDish/WhiteRice';
import PastaRigatoni from './component/MainDish/PastaRigatoni';
import Amala from './component/MainDish/Amala';
import ButterFlyPasta from './component/MainDish/ButterFlyPasta';
import BeefBurger from './component/BestSeller/BeefBurger';
import Shawarma from './component/BestSeller/Shawarma';
import Pizza from './component/BestSeller/Pizza';
import CheesyBread from './component/BestSeller/CheesyBread';
import JollofSpaghetti from './component/BestSeller/JollofSpaghetti';
import DiscountedOffers from './component/Offers/DiscountedOffers';
import ForgotPassword from './component/ForgotPassword';
import { CartProvider } from './component/CartContext';
import CheckoutScreen from './component/CheckoutScreen';
import PaymentScreen from './component/PaymentScreen';
import CardPopUp from './component/CardPopUp';
import MealPlan from './component/MealPlan';
import TwoforOne from './component/Offers/TwoforOne'
import Combos from './component/Offers/Combos'
import UptoFifty from './component/Offers/UptoFifty'
import UptoSeventyFive from './component/Offers/UptoSeventyFive'
import { WishlistProvider } from './component/WishlistContext';
import WishList from './component/WishList';
import SingleProduct from './component/SingleProduct'

// ------------------ Navigation ------------------
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

// ------------------ Auth Context ------------------
const AuthContext = createContext();
export function useAuth() {
  return useContext(AuthContext);
}

// ------------------ Auth Stack ------------------
function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={Welcome} />
      <Stack.Screen name="Signin" component={Signin} />
      <Stack.Screen name="Signup" component={Signup} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
    </Stack.Navigator>
  );
}

// ------------------ Main Stack ------------------
function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainScreen" component={MainScreen} />
      <Stack.Screen name="MainDishes" component={MainDishes} />
      <Stack.Screen name="CartScreen" component={CartScreen} />
      <Stack.Screen name="BestSellers" component={BestSellers} />
      <Stack.Screen name="DiscountedOffers" component={DiscountedOffers} />
      <Stack.Screen name="FriedRice" component={FriedRice} />
      <Stack.Screen name="JollofRice" component={JollofRice} />
      <Stack.Screen name="WhiteRice" component={WhiteRice} />
      <Stack.Screen name="PastaRigatoni" component={PastaRigatoni} />
      <Stack.Screen name="Amala" component={Amala} />
      <Stack.Screen name="ButterFlyPasta" component={ButterFlyPasta} />
      <Stack.Screen name="SingleProduct" component={SingleProduct} />
      <Stack.Screen name="BeefBurger" component={BeefBurger} />
      <Stack.Screen name="Shawarma" component={Shawarma} />
      <Stack.Screen name="Pizza" component={Pizza} />
      <Stack.Screen name="CheesyBread" component={CheesyBread} />
      <Stack.Screen name="JollofSpaghetti" component={JollofSpaghetti} />
      <Stack.Screen name="CheckoutScreen" component={CheckoutScreen} />
      <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
      <Stack.Screen name="CardPopUp" component={CardPopUp} />
      <Stack.Screen name='TwoforOne' component={TwoforOne}/>
      <Stack.Screen name='Combos' component={Combos}/>
      <Stack.Screen name = "UptoFifty" component={UptoFifty}/>
      <Stack.Screen name='UptoSeventyFive' component={UptoSeventyFive}/>
      <Stack.Screen
        name="MealPlan"
        component={MealPlan}
        options={{ presentation: 'modal', headerShown: false }}
      />
    </Stack.Navigator>
  );
}

// ------------------ Drawer Navigator with Logout ------------------
function CustomDrawerContent(props) {
  const { logout } = useAuth();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure?', [
      { text: 'Cancel' },
      { text: 'Logout', onPress: () => logout() },
    ]);
  };

  return (
    <View style={{ flex: 1, justifyContent: 'space-between' }}>
      <View>
        <DrawerItemList {...props} />
      </View>
      <DrawerItem
        label="Logout"
        onPress={handleLogout}
        inactiveTintColor="#fff"
        activeTintColor="#fff"
        labelStyle={{ color: '#fff', fontWeight: 'bold' }}
        style={{ marginBottom: 20 }}
      />
    </View>
  );
}

function AppDrawer() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#fff',
        drawerInactiveTintColor: '#fff',
        drawerStyle: { backgroundColor: '#F97B63', width: 250 },
        drawerLabelStyle: { fontSize: 15, marginLeft: -10 },
      }}
    >
      <Drawer.Screen name="Home" component={MainStack} />
      <Drawer.Screen name="Profile" component={MainScreen} />
      <Drawer.Screen name="Wishlist" component={WishList} />
      <Drawer.Screen name="Orders" component={CheckoutScreen} />
      <Drawer.Screen name="Payment Methods" component={PaymentScreen} />
    </Drawer.Navigator>
  );
}

// ------------------ Root App ------------------
export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [userToken, setUserToken] = useState(null);

  // Initialize token from AsyncStorage
  useEffect(() => {
    const checkToken = async () => {
      const token = await AsyncStorage.getItem('token');
      setUserToken(token);
      setIsLoading(false);
    };
    checkToken();
  }, []);

  const login = async (token) => {
    await AsyncStorage.setItem('token', token);
    setUserToken(token);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('token');
    setUserToken(null);
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#FF6347" />
      </View>
    );
  }

  return (
    <AuthContext.Provider value={{ userToken, login, logout }}>
      <SafeAreaProvider>
        <CartProvider>
          <WishlistProvider>
            <NavigationContainer>
              {userToken ? <AppDrawer /> : <AuthStack />}
            </NavigationContainer>
          </WishlistProvider>
        </CartProvider>
      </SafeAreaProvider>
    </AuthContext.Provider>
  );
}
























































































































































// import React from "react";
// import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import MatrimonyList from "./component/MatrimonyList";
// import ProfileDetail from "./component/ProfileDetail";

// const Stack = createNativeStackNavigator();

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator initialRouteName="MatrimonyList">
//         <Stack.Screen 
//           name="MatrimonyList" 
//           component={MatrimonyList} 
//           options={{ title: "Profiles" }} 
//         />
//         <Stack.Screen 
//           name="ProfileDetail" 
//           component={ProfileDetail} 
//           options={{ title: "Profile Detail" }} 
//         />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }








