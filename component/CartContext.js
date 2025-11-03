// import React, { createContext, useState } from 'react';

// // Create context
// export const CartContext = createContext();

// // Provider component
// export const CartProvider = ({ children }) => {
//   const [cartItems, setCartItems] = useState([]);

//   // Add or update product in cart
//   const addToCart = (product) => {
//     setCartItems((prev) => {
//       const existing = prev.find((item) => item.id === product.id);
//       if (existing) {
//         // Update quantity
//         return prev.map((item) =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + product.quantity }
//             : item
//         );
//       } else {
//         return [...prev, product];
//       }
//     });
//   };

//   // Remove product
//   const removeFromCart = (id) => {
//     setCartItems((prev) => prev.filter((item) => item.id !== id));
//   };

//   // Update quantity manually
//   const updateQuantity = (id, quantity) => {
//     setCartItems((prev) =>
//       prev.map((item) =>
//         item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
//       )
//     );
//   };

//   return (
//     <CartContext.Provider
//       value={{ cartItems, addToCart, removeFromCart, updateQuantity }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };




// src/component/CartContext.js (or wherever your file is located)

import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // ✅ Add a loading state

  // ✅ 1. Load cart from storage when the app starts
  useEffect(() => {
    const loadCartData = async () => {
      try {
        const storedCart = await AsyncStorage.getItem("cartItems");
        if (storedCart !== null) {
          setCartItems(JSON.parse(storedCart));
        }
      } catch (error) {
        console.error("Failed to load cart data from storage", error);
      } finally {
        setIsLoading(false); // ✅ Stop loading once done
      }
    };

    loadCartData();
  }, []);

  // ✅ 2. Save cart to storage whenever it changes
  useEffect(() => {
    // We don't want to save the initial empty array before loading is complete
    if (!isLoading) {
      const saveCartData = async () => {
        try {
          const jsonValue = JSON.stringify(cartItems);
          await AsyncStorage.setItem("cartItems", jsonValue);
        } catch (error) {
          console.error("Failed to save cart data to storage", error);
        }
      };

      saveCartData();
    }
  }, [cartItems, isLoading]); // ✅ Depend on cartItems and isLoading

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        // If it exists, update its quantity instead of adding a new one
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        );
      }
      return [...prevItems, product];
    });
  };

  const updateQuantity = (productId, quantity) => {
    setCartItems((prevItems) => {
      // If new quantity is 0 or less, remove the item
      if (quantity <= 0) {
        return prevItems.filter((item) => item.id !== productId);
      }
      // Otherwise, update the quantity
      return prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: quantity } : item
      );
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};