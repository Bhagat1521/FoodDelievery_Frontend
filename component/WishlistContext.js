// // component/WishlistContext.js
// import React, { createContext, useState } from "react";

// export const WishlistContext = createContext();

// export const WishlistProvider = ({ children }) => {
//   const [wishlistItems, setWishlistItems] = useState([]);

//   const addToWishlist = (product) => {
//     setWishlistItems((prev) => [...prev, product]);
//   };

//   const removeFromWishlist = (productId) => {
//     setWishlistItems((prev) => prev.filter((item) => item.id !== productId));
//   };

//   const isInWishlist = (productId) => {
//     return wishlistItems.some((item) => item.id === productId);
//   };

//   return (
//     <WishlistContext.Provider
//       value={{ wishlistItems, addToWishlist, removeFromWishlist, isInWishlist }}
//     >
//       {children}
//     </WishlistContext.Provider>
//   );
// };




import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const WishlistContext = createContext();

// A unique key to identify the wishlist data in the device's storage
const WISHLIST_STORAGE_KEY = '@my_app_wishlist_items';

export const WishlistProvider = ({ children }) => {
    const [wishlistItems, setWishlistItems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // This effect runs only once when the app/provider starts
    useEffect(() => {
        const loadWishlistFromStorage = async () => {
            try {
                // Attempt to get the saved wishlist from storage
                const storedWishlist = await AsyncStorage.getItem(WISHLIST_STORAGE_KEY);
                // If data exists, parse it from a string back into an array
                if (storedWishlist !== null) {
                    setWishlistItems(JSON.parse(storedWishlist));
                }
            } catch (error) {
                console.error("Failed to load wishlist from storage.", error);
            } finally {
                // Set loading to false after attempting to load
                setIsLoading(false);
            }
        };

        loadWishlistFromStorage();
    }, []);

    // This effect runs whenever the wishlistItems array changes
    useEffect(() => {
        // We avoid saving during the initial load to prevent writing an empty array to storage
        if (!isLoading) {
            const saveWishlistToStorage = async () => {
                try {
                    // Convert the wishlist array into a JSON string to store it
                    const stringifiedWishlist = JSON.stringify(wishlistItems);
                    await AsyncStorage.setItem(WISHLIST_STORAGE_KEY, stringifiedWishlist);
                } catch (error) {
                    console.error("Failed to save wishlist to storage.", error);
                }
            };
            saveWishlistToStorage();
        }
    }, [wishlistItems, isLoading]);


    const addToWishlist = (product) => {
        setWishlistItems((prevItems) => {
            // Prevent adding duplicate items
            if (prevItems.some(item => item.id === product.id)) {
                return prevItems;
            }
            return [...prevItems, product];
        });
    };

    const removeFromWishlist = (productId) => {
        setWishlistItems((prevItems) =>
            prevItems.filter((item) => item.id !== productId)
        );
    };

    const isInWishlist = (productId) => {
        return wishlistItems.some((item) => item.id === productId);
    };

    // To prevent a flicker of empty content, we don't render the app until the list is loaded
    if (isLoading) {
        return null;
    }

    return (
        <WishlistContext.Provider
            value={{
                wishlistItems,
                addToWishlist,
                removeFromWishlist,
                isInWishlist,
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
};
