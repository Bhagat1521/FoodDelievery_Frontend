// 2 different API'S for 20 entries

// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   StyleSheet,
//   ActivityIndicator,
//   SafeAreaView,
//   TouchableOpacity,
// } from "react-native";

// const MatrimonyList = ({ navigation }) => {
//   const [profiles, setProfiles] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [page, setPage] = useState(1); // current page
//   const pageSize = 10; // profiles per page

//   const api1 = "https://mocki.io/v1/6ec27828-f5d8-4f40-89b6-a7ffbdf3e184"; // first 10 profiles
//   const api2 = "https://mocki.io/v1/440909ad-d40b-4196-b6a2-57ea4c1141a8"; // next 10 profiles

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const data1 = await fetch(api1).then((res) => res.json());
//         const data2 = await fetch(api2).then((res) => res.json());

//         const combinedProfiles = [
//           ...(data1.profiles || []),
//           ...(data2.profiles || []),
//         ];

//         setProfiles(combinedProfiles);
//       } catch (err) {
//         console.error("API fetch error:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   const renderItem = ({ item }) => (
//     <TouchableOpacity
//       style={styles.card}
//       onPress={() => navigation.navigate("ProfileDetail", { profile: item })}
//     >
//       <View style={styles.info}>
//         <Text style={styles.name}>
//           {item.first_name} {item.last_name}
//         </Text>

//         <Text>
//           <Text style={styles.bold}>Age: </Text>
//           {item.age}
//         </Text>

//         <Text>
//           <Text style={styles.bold}>Caste: </Text>
//           {item.caste}
//         </Text>
//         <Text>
//           <Text style={styles.bold}>Education: </Text>
//           {item.education}
//         </Text>
//         <Text>
//           <Text style={styles.bold}>Occupation: </Text>
//           {item.occupation}
//         </Text>
//         <Text>
//           <Text style={styles.bold}>City: </Text>
//           {item.city}
//         </Text>
//         <Text>
//           <Text style={styles.bold}>State: </Text>
//           {item.state}
//         </Text>
//       </View>
//       <Image source={{ uri: item.profile_photo }} style={styles.photo} />
//     </TouchableOpacity>
//   );

//   if (loading) {
//     return (
//       <View style={styles.loading}>
//         <ActivityIndicator size="large" color="#3498db" />
//       </View>
//     );
//   }

//   if (!profiles.length) {
//     return (
//       <View style={styles.loading}>
//         <Text>No profiles found</Text>
//       </View>
//     );
//   }

//   // Slice profiles for current page
//   const startIndex = (page - 1) * pageSize;
//   const endIndex = startIndex + pageSize;
//   const currentPageData = profiles.slice(startIndex, endIndex);

//   // Total number of pages
//   const totalPages = Math.ceil(profiles.length / pageSize);

//   return (
//     <SafeAreaView style={styles.container}>
//       <FlatList
//         data={currentPageData}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={renderItem}
//         contentContainerStyle={{ paddingBottom: 20 }}
//       />

//       {/* Pagination buttons */}
//       <View style={styles.pagination}>
//         {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
//           <TouchableOpacity
//             key={p}
//             style={[styles.pageButton, page === p && styles.activePage]}
//             onPress={() => setPage(p)}
//           >
//             <Text style={styles.pageText}>{p}</Text>
//           </TouchableOpacity>
//         ))}
//       </View>
//     </SafeAreaView>
//   );
// };

// export default MatrimonyList;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f2f2f2",
//   },
//   loading: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   card: {
//     flexDirection: "row", // info left, image right
//     justifyContent: "space-between",
//     backgroundColor: "#fff",
//     marginHorizontal: 16,
//     marginVertical: 8,
//     borderRadius: 12,
//     padding: 16,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 6,
//     elevation: 3,
//   },
//   photo: {
//     width: 100,
//     height: 100,
//     borderRadius: 20, // square with rounded corners
//   },
//   info: {
//     flex: 1,
//     marginRight: 12,
//     justifyContent: "center",
//   },
//   name: {
//     fontSize: 18,
//     fontWeight: "bold",
//     marginBottom: 4,
//   },
//   bold: {
//     fontWeight: "bold",
//   },
//   pagination: {
//     flexDirection: "row",
//     justifyContent: "center",
//     paddingVertical: 12,
//   },
//   pageButton: {
//     marginHorizontal: 8,
//     padding: 10,
//     borderRadius: 8,
//     backgroundColor: "#ccc",
//   },
//   activePage: {
//     backgroundColor: "#3498db",
//   },
//   pageText: {
//     color: "#fff",
//     fontWeight: "bold",
//   },
// });














// All data in one API but valid for only one day , we can create another one.
// import React, { useEffect, useState } from "react";
// import {
//     View,
//     Text,
//     FlatList,
//     Image,
//     StyleSheet,
//     ActivityIndicator,
//     SafeAreaView,
//     TouchableOpacity,
// } from "react-native";

// const MatrimonyList = ({ navigation }) => {
//     const [profiles, setProfiles] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [page, setPage] = useState(1); // current page
//     const pageSize = 10; // profiles per page

//     const api = "https://api.jsonbin.io/v3/qs/68ecca16d0ea881f40a04357";


//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const res = await fetch(api, {
//                     headers: {
//                         "X-Access-Key": "YOUR_JSONBIN_API_KEY_IF_REQUIRED" // optional for public bins
//                     }
//                 });
//                 const data = await res.json();
//                 // JSONBin v3 wraps your data in "record"
//                 if (data && data.record && data.record.profiles) {
//                     setProfiles(data.record.profiles);
//                 } else {
//                     console.error("Profiles not found in API response");
//                 }
//             } catch (err) {
//                 console.error("API fetch error:", err);
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchData();
//     }, []);

//     const renderItem = ({ item }) => (
//         <TouchableOpacity
//             style={styles.card}
//             onPress={() => navigation.navigate("ProfileDetail", { profile: item })}
//         >
//             <View style={styles.info}>
//                 <Text style={styles.name}>
//                     {item.first_name} {item.last_name}
//                 </Text>

//                 <Text>
//                     <Text style={styles.bold}>Age: </Text>
//                     {item.age}
//                 </Text>

//                 <Text>
//                     <Text style={styles.bold}>Caste: </Text>
//                     {item.caste}
//                 </Text>
//                 <Text>
//                     <Text style={styles.bold}>Education: </Text>
//                     {item.education}
//                 </Text>
//                 <Text>
//                     <Text style={styles.bold}>Occupation: </Text>
//                     {item.occupation}
//                 </Text>
//                 <Text>
//                     <Text style={styles.bold}>City: </Text>
//                     {item.city}
//                 </Text>
//                 <Text>
//                     <Text style={styles.bold}>State: </Text>
//                     {item.state}
//                 </Text>
//             </View>
//             <Image source={{ uri: item.profile_photo }} style={styles.photo} />
//         </TouchableOpacity>
//     );

//     if (loading) {
//         return (
//             <View style={styles.loading}>
//                 <ActivityIndicator size="large" color="#3498db" />
//             </View>
//         );
//     }

//     if (!profiles.length) {
//         return (
//             <View style={styles.loading}>
//                 <Text>No profiles found</Text>
//             </View>
//         );
//     }

//     // Slice profiles for current page
//     const startIndex = (page - 1) * pageSize;
//     const endIndex = startIndex + pageSize;
//     const currentPageData = profiles.slice(startIndex, endIndex);

//     // Total number of pages
//     const totalPages = Math.ceil(profiles.length / pageSize);

//     return (
//         <SafeAreaView style={styles.container}>
//             <FlatList
//                 data={currentPageData}
//                 keyExtractor={(item) => item.id.toString()}
//                 renderItem={renderItem}
//                 contentContainerStyle={{ paddingBottom: 20 }}
//             />

//             {/* Pagination buttons */}
//             <View style={styles.pagination}>
//                 {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
//                     <TouchableOpacity
//                         key={p}
//                         style={[styles.pageButton, page === p && styles.activePage]}
//                         onPress={() => setPage(p)}
//                     >
//                         <Text style={styles.pageText}>{p}</Text>
//                     </TouchableOpacity>
//                 ))}
//             </View>
//         </SafeAreaView>
//     );
// };

// export default MatrimonyList;

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: "#f2f2f2",
//     },
//     loading: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     card: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         backgroundColor: "#fff",
//         marginHorizontal: 16,
//         marginVertical: 8,
//         borderRadius: 12,
//         padding: 16,
//         shadowColor: "#000",
//         shadowOpacity: 0.1,
//         shadowRadius: 6,
//         elevation: 3,
//     },
//     photo: {
//         width: 100,
//         height: 100,
//         borderRadius: 20,
//     },
//     info: {
//         flex: 1,
//         marginRight: 12,
//         justifyContent: "center",
//     },
//     name: {
//         fontSize: 18,
//         fontWeight: "bold",
//         marginBottom: 4,
//     },
//     bold: {
//         fontWeight: "bold",
//     },
//     pagination: {
//         flexDirection: "row",
//         justifyContent: "center",
//         paddingVertical: 12,
//     },
//     pageButton: {
//         marginHorizontal: 8,
//         padding: 10,
//         borderRadius: 8,
//         backgroundColor: "#ccc",
//     },
//     activePage: {
//         backgroundColor: "#3498db",
//     },
//     pageText: {
//         color: "#fff",
//         fontWeight: "bold",
//     },
// });





// Using GitHub
// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   StyleSheet,
//   ActivityIndicator,
//   SafeAreaView,
//   TouchableOpacity,
// } from "react-native";

// const MatrimonyList = ({ navigation }) => {
//   const [profiles, setProfiles] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [page, setPage] = useState(1); // current page
//   const pageSize = 10; // profiles per page

//   const api =
//     "https://gist.githubusercontent.com/Bhagat1521/ad03b39242b7779a19741dbac59b67e1/raw/b6659a9408a56197456cbf0e6b1e3069fa282ada/profiles.json";

//   useEffect(() => {
//   const fetchData = async () => {
//     try {
//       const res = await fetch(api);
//       const data = await res.json();

//       // Gist returns { profiles: [...] }
//       if (data && Array.isArray(data.profiles)) {
//         setProfiles(data.profiles);
//       } else {
//         console.error("Profiles not found in API response:", data);
//       }
//     } catch (err) {
//       console.error("API fetch error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };
//   fetchData();
// }, []);


//   const renderItem = ({ item }) => (
//     <TouchableOpacity
//       style={styles.card}
//       onPress={() => navigation.navigate("ProfileDetail", { profile: item })}
//     >
//       <View style={styles.info}>
//         <Text style={styles.name}>
//           {item.first_name} {item.last_name}
//         </Text>

//         <Text>
//           <Text style={styles.bold}>Age: </Text>
//           {item.age}
//         </Text>

//         <Text>
//           <Text style={styles.bold}>Caste: </Text>
//           {item.caste}
//         </Text>
//         <Text>
//           <Text style={styles.bold}>Education: </Text>
//           {item.education}
//         </Text>
//         <Text>
//           <Text style={styles.bold}>Occupation: </Text>
//           {item.occupation}
//         </Text>
//         <Text>
//           <Text style={styles.bold}>City: </Text>
//           {item.city}
//         </Text>
//         <Text>
//           <Text style={styles.bold}>State: </Text>
//           {item.state}
//         </Text>
//       </View>
//       <Image source={{ uri: item.profile_photo }} style={styles.photo} />
//     </TouchableOpacity>
//   );

//   if (loading) {
//     return (
//       <View style={styles.loading}>
//         <ActivityIndicator size="large" color="#3498db" />
//       </View>
//     );
//   }

//   if (!profiles.length) {
//     return (
//       <View style={styles.loading}>
//         <Text>No profiles found</Text>
//       </View>
//     );
//   }

//   // Slice profiles for current page
//   const startIndex = (page - 1) * pageSize;
//   const endIndex = startIndex + pageSize;
//   const currentPageData = profiles.slice(startIndex, endIndex);

//   // Total number of pages
//   const totalPages = Math.ceil(profiles.length / pageSize);

//   return (
//     <SafeAreaView style={styles.container}>
//       <FlatList
//         data={currentPageData}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={renderItem}
//         contentContainerStyle={{ paddingBottom: 20 }}
//       />

//       {/* Pagination buttons */}
//       <View style={styles.pagination}>
//         {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
//           <TouchableOpacity
//             key={p}
//             style={[styles.pageButton, page === p && styles.activePage]}
//             onPress={() => setPage(p)}
//           >
//             <Text style={styles.pageText}>{p}</Text>
//           </TouchableOpacity>
//         ))}
//       </View>
//     </SafeAreaView>
//   );
// };

// export default MatrimonyList;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f2f2f2",
//   },
//   loading: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   card: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     backgroundColor: "#fff",
//     marginHorizontal: 16,
//     marginVertical: 8,
//     borderRadius: 12,
//     padding: 16,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 6,
//     elevation: 3,
//   },
//   photo: {
//     width: 100,
//     height: 100,
//     borderRadius: 20,
//   },
//   info: {
//     flex: 1,
//     marginRight: 12,
//     justifyContent: "center",
//   },
//   name: {
//     fontSize: 18,
//     fontWeight: "bold",
//     marginBottom: 4,
//   },
//   bold: {
//     fontWeight: "bold",
//   },
//   pagination: {
//     flexDirection: "row",
//     justifyContent: "center",
//     paddingVertical: 12,
//   },
//   pageButton: {
//     marginHorizontal: 8,
//     padding: 10,
//     borderRadius: 8,
//     backgroundColor: "#ccc",
//   },
//   activePage: {
//     backgroundColor: "#3498db",
//   },
//   pageText: {
//     color: "#fff",
//     fontWeight: "bold",
//   },
// });






// search functionality

// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   StyleSheet,
//   ActivityIndicator,
//   SafeAreaView,
//   TouchableOpacity,
//   TextInput,
//   Keyboard, // 1. Import Keyboard
// } from "react-native";

// const MatrimonyList = ({ navigation }) => {
//   const [profiles, setProfiles] = useState([]);
//   const [filteredProfiles, setFilteredProfiles] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [page, setPage] = useState(1);
//   const [searchQuery, setSearchQuery] = useState("");

//   const pageSize = 10;
//   const api =
//     "https://gist.githubusercontent.com/Bhagat1521/ad03b39242b7779a19741dbac59b67e1/raw/b6659a9408a56197456cbf0e6b1e3069fa282ada/profiles.json";

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await fetch(api);
//         const data = await res.json();
//         if (data && Array.isArray(data.profiles)) {
//           setProfiles(data.profiles);
//           setFilteredProfiles(data.profiles);
//         } else {
//           console.error("Profiles not found in API response:", data);
//         }
//       } catch (err) {
//         console.error("API fetch error:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   useEffect(() => {
//     const lowerCaseQuery = searchQuery.toLowerCase().trim();
//     if (!lowerCaseQuery) {
//       setFilteredProfiles(profiles);
//     } else {
//       const filteredData = profiles.filter((item) => {
//         const casteMatch = item.caste.toLowerCase().includes(lowerCaseQuery);
//         const educationMatch = item.education.toLowerCase().includes(lowerCaseQuery);
//         const occupationMatch = item.occupation.toLowerCase().includes(lowerCaseQuery);
//         return casteMatch || educationMatch || occupationMatch;
//       });
//       setFilteredProfiles(filteredData);
//     }
//     setPage(1);
//   }, [searchQuery, profiles]);

//   // 2. Function to handle clearing the search
//   const handleClearSearch = () => {
//     setSearchQuery("");
//     Keyboard.dismiss();
//   };

//   const renderItem = ({ item }) => (
//     <TouchableOpacity
//       style={styles.card}
//       onPress={() => navigation.navigate("ProfileDetail", { profile: item })}
//     >
//       <View style={styles.info}>
//         <Text style={styles.name}>
//           {item.first_name} {item.last_name}
//         </Text>
//         <Text>
//           <Text style={styles.bold}>Age: </Text>
//           {item.age}
//         </Text>
//         <Text>
//           <Text style={styles.bold}>Caste: </Text>
//           {item.caste}
//         </Text>
//         <Text>
//           <Text style={styles.bold}>Education: </Text>
//           {item.education}
//         </Text>
//         <Text>
//           <Text style={styles.bold}>Occupation: </Text>
//           {item.occupation}
//         </Text>
//         <Text>
//           <Text style={styles.bold}>City: </Text>
//           {item.city}
//         </Text>
//         <Text>
//           <Text style={styles.bold}>State: </Text>
//           {item.state}
//         </Text>
//       </View>
//       <Image source={{ uri: item.profile_photo }} style={styles.photo} />
//     </TouchableOpacity>
//   );

//   if (loading) {
//     return (
//       <View style={styles.loading}>
//         <ActivityIndicator size="large" color="#3498db" />
//       </View>
//     );
//   }

//   const startIndex = (page - 1) * pageSize;
//   const endIndex = startIndex + pageSize;
//   const currentPageData = filteredProfiles.slice(startIndex, endIndex);
//   const totalPages = Math.ceil(filteredProfiles.length / pageSize);

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* 3. Updated Search Bar with Clear Button */}
//       <View style={styles.searchContainer}>
//         <View style={styles.searchBarWrapper}>
//           <TextInput
//             style={styles.searchInput}
//             placeholder="Search by caste, education, occupation..."
//             placeholderTextColor={"#888"}
//             value={searchQuery}
//             onChangeText={setSearchQuery}
//           />
//           {searchQuery.length > 0 && (
//             <TouchableOpacity onPress={handleClearSearch} style={styles.clearButton}>
//               <Text style={styles.clearButtonText}>✕</Text>
//             </TouchableOpacity>
//           )}
//         </View>
//       </View>

//       {currentPageData.length > 0 ? (
//         <FlatList
//           data={currentPageData}
//           keyExtractor={(item) => item.id.toString()}
//           renderItem={renderItem}
//           contentContainerStyle={{ paddingBottom: 20 }}
//         />
//       ) : (
//         <View style={styles.loading}>
//           <Text>No profiles found matching your search.</Text>
//         </View>
//       )}

//       {totalPages > 1 && (
//         <View style={styles.pagination}>
//           {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
//             <TouchableOpacity
//               key={p}
//               style={[styles.pageButton, page === p && styles.activePage]}
//               onPress={() => setPage(p)}
//             >
//               <Text style={styles.pageText}>{p}</Text>
//             </TouchableOpacity>
//           ))}
//         </View>
//       )}
//     </SafeAreaView>
//   );
// };

// export default MatrimonyList;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f2f2f2",
//   },
//   searchContainer: {
//     padding: 16,
//     backgroundColor: '#fff',
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   // 4. New and updated styles for the search bar wrapper and clear button
//   searchBarWrapper: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#f9f9f9',
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#ddd',
//   },
//   searchInput: {
//     flex: 1,
//     height: 40,
//     paddingHorizontal: 12,
//     color: '#000', // Ensure text color is visible
//   },
//   clearButton: {
//     padding: 8,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   clearButtonText: {
//     fontSize: 18,
//     color: '#666',
//   },
//   loading: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   card: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     backgroundColor: "#fff",
//     marginHorizontal: 16,
//     marginVertical: 8,
//     borderRadius: 12,
//     padding: 16,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 6,
//     elevation: 3,
//   },
//   photo: {
//     width: 100,
//     height: 100,
//     borderRadius: 20,
//   },
//   info: {
//     flex: 1,
//     marginRight: 12,
//     justifyContent: "center",
//   },
//   name: {
//     fontSize: 18,
//     fontWeight: "bold",
//     marginBottom: 4,
//   },
//   bold: {
//     fontWeight: "bold",
//   },
//   pagination: {
//     flexDirection: "row",
//     justifyContent: "center",
//     paddingVertical: 12,
//   },
//   pageButton: {
//     marginHorizontal: 8,
//     padding: 10,
//     borderRadius: 8,
//     backgroundColor: "#ccc",
//   },
//   activePage: {
//     backgroundColor: "#3498db",
//   },
//   pageText: {
//     color: "#fff",
//     fontWeight: "bold",
//   },
// });







