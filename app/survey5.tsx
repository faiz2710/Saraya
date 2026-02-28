import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

const challenges = [
  "Basic: Baru memulai",
  "Menengah: Paham dasar keuangan",
  "Mahir: Paham perencanaan dan analisis",
];

export default function OnboardingChallenge() {
  const [selected, setSelected] = useState<string | null>(null);
  const router = useRouter();

  const handleNext = () => {
    if (!selected) return;
    console.log("Kemampuan Finansial:", selected);
    router.push("/congrats");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        <View style={styles.logoCircle}>
          <Image
            source={require("../assets/images/logo.png")}
            style={styles.logoImage}
          />
        </View>
      </View>

      {/* TITLE */}
      <Text style={styles.title}>
        Kemampuan Finansial Anda saat ini (pilih yang paling sesuai):{" "}
      </Text>

      {/* OPTIONS */}
      <View style={styles.list}>
        {challenges.map((item) => {
          const active = selected === item;
          return (
            <TouchableOpacity
              key={item}
              style={[styles.option, active && styles.optionActive]}
              onPress={() => setSelected(item)}
            >
              <Text
                style={[styles.optionText, active && styles.optionTextActive]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* BUTTON */}
      <TouchableOpacity
        style={[styles.button, { opacity: selected ? 1 : 0.4 }]}
        onPress={handleNext}
        disabled={!selected}
      >
        <Text style={styles.buttonText}>Lanjut</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F2",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  logoContainer: {
    marginTop: 50,
    marginBottom: 10,
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 100,
    backgroundColor: "#C81D25",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    overflow: "hidden",
  },

  logoImage: {
    width: 80,
    height: 80,
    resizeMode: "contain",
  },

  title: {
    fontSize: 18,
    fontWeight: "300",
    color: "#333",
    marginBottom: 30,
    alignSelf: "flex-start",
    marginTop: 40,
  },

  list: {
    width: "100%",
    gap: 12,
    marginTop: 70,
  },

  option: {
    width: "100%",
    height: 50,
    backgroundColor: "#EFEFEF",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  optionActive: {
    backgroundColor: "#C91C2D",
  },

  optionText: {
    fontSize: 15,
    color: "#555",
    fontWeight: "500",
  },

  optionTextActive: {
    color: "#fff",
    fontWeight: "600",
  },

  button: {
    width: "100%",
    height: 52,
    backgroundColor: "#C91C2D",
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 40,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
