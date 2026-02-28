import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

export default function GetStartedScreen() {
  const name = "Gloria";

  return (
    <SafeAreaView style={styles.container}>
      {/* Logo */}
      <View style={styles.logoWrapper}>
        <View style={styles.logoCircle}>
          <Image
            source={require("../assets/images/logo.png")}
            style={styles.logo}
          />
        </View>
      </View>

      {/* Title */}
      <Text style={styles.title}>SARAYA</Text>

      {/* Subtitle */}
      <Text style={styles.welcomeText}>
        Selamat datang di Saraya,{"\n"} {name}
      </Text>
      <Text style={styles.subtitle}>
        Mari kita mulai untuk mempersiapkan konten{"\n"}
        pilihan sesuai dengan kebutuhan kamu!
      </Text>

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/survey1")}
      >
        <Text style={styles.buttonText}>Mulai Sekarang!</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#EFEFEF",
  },

  logoWrapper: {
    marginTop: 160,
  },

  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#C81D25",
    justifyContent: "center",
    alignItems: "center",

    elevation: 12,
    shadowColor: "#C81D25",
    shadowOpacity: 0.35,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
  },

  logo: {
    width: 70,
    height: 70,
    resizeMode: "contain",
  },

  title: {
    fontSize: 32,
    fontWeight: "600",
    letterSpacing: 3,
    marginTop: 12,
  },

  welcomeText: {
    fontSize: 30,
    fontWeight: "500",
    marginTop: 40,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    marginTop: 30,
    lineHeight: 30,
  },

  button: {
    marginTop: 30,
    backgroundColor: "#C81D25",
    paddingHorizontal: 90,
    paddingVertical: 14,
    borderRadius: 30,

    elevation: 5,
    shadowColor: "#C81D25",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});