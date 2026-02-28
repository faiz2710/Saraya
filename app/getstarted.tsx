import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { router, useRouter } from "expo-router";

export default function GetStartedScreen() {
    const router = useRouter();
  return (
    <SafeAreaView style={styles.container}>
      {/* Top Red Curve */}
      <LinearGradient colors={["#BB1624", "#450A00"]} style={styles.topBlob} />

      {/* Logo Circle */}
      <View style={styles.logoWrapper}>
        <LinearGradient
          colors={["#BB1624", "#450A00"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.logoCircle}
        >
          <Image
            source={require("../assets/images/logo.png")}
            style={styles.logo}
          />
        </LinearGradient>
      </View>

      {/* Text */}
      <Text style={styles.title}>SARAYA</Text>
      <Text style={styles.subtitle}>
        Master Finance, Earn Rewards,{"\n"}Grow Faster!
      </Text>

      {/* Button */}
      <TouchableOpacity style={styles.button} onPress={() => router.push("/login")}>
        <Text style={styles.buttonText}>Mulai Sekarang!</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EDEDED",
    alignItems: "center",
  },

  topBlob: {
    position: "absolute",
    top: -320,
    right: -300,
    width: 800,
    height: 700,
    borderRadius: 300,
  },

  logoWrapper: {
    marginTop: 140,
    alignItems: "center",
  },

  logoCircle: {
    width: 120,
    height: 120,
    marginTop:140,
    borderRadius: 60,
    backgroundColor: "#C81D25",
    justifyContent: "center",
    alignItems: "center",
    elevation: 12,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 6 },
  },

  logo: {
    width: 80,
    height: 80,
    resizeMode: "contain",
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    marginTop: 10,
    letterSpacing: 2,
  },

  subtitle: {
    fontSize: 16,
    color: "#444",
    textAlign: "center",
    marginVertical: 15,
    marginTop: 55,
    lineHeight: 25,
  },

  button: {
    marginTop: 40,
    backgroundColor: "#C81D25",
    paddingHorizontal: 90,
    paddingVertical: 14,
    borderRadius: 30,
    elevation: 4,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
