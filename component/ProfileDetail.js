import React from "react";
import { View, Text, Image, ScrollView, StyleSheet, SafeAreaView } from "react-native";

const ProfileDetail = ({ route }) => {
  const { profile } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Image */}
        <Image source={{ uri: profile.profile_photo }} style={styles.profileImage} />

        {/* Name & Age */}
        <Text style={styles.name}>
          {profile.first_name} {profile.last_name}, {profile.age}
        </Text>

        {/* Main Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Basic Information</Text>
          <Text><Text style={styles.bold}>Gender: </Text>{profile.gender}</Text>
          <Text><Text style={styles.bold}>Height: </Text>{profile.height_cm} cm</Text>
          <Text><Text style={styles.bold}>Marital Status: </Text>{profile.marital_status}</Text>
          <Text><Text style={styles.bold}>Religion: </Text>{profile.religion}</Text>
          <Text><Text style={styles.bold}>Caste: </Text>{profile.caste}</Text>
          <Text><Text style={styles.bold}>Mother Tongue: </Text>{profile.mother_tongue}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Education & Occupation</Text>
          <Text><Text style={styles.bold}>Education: </Text>{profile.education}</Text>
          <Text><Text style={styles.bold}>Occupation: </Text>{profile.occupation}</Text>
          <Text><Text style={styles.bold}>Annual Income: </Text>₹{profile.annual_income.toLocaleString()}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Location</Text>
          <Text><Text style={styles.bold}>City: </Text>{profile.city}</Text>
          <Text><Text style={styles.bold}>State: </Text>{profile.state}</Text>
          <Text><Text style={styles.bold}>Country: </Text>{profile.country}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text>{profile.about_me}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Horoscope</Text>
          <Text><Text style={styles.bold}>Sun Sign: </Text>{profile.horoscope.sun_sign}</Text>
          <Text><Text style={styles.bold}>Nakshatra: </Text>{profile.horoscope.nakshatra}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Looking For</Text>
          <Text>{profile.looking_for}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileDetail;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  scrollContent: {
    padding: 16,
    alignItems: "center",
  },
  profileImage: {
    width: 180,
    height: 180,
    borderRadius: 20,
    marginBottom: 16,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  section: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },
  bold: {
    fontWeight: "bold",
  },
});
