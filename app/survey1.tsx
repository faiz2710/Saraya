import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function survey1() {
  const [businessName, setBusinessName] = useState("");
  const router = useRouter();

  const handleNext = () => {
    if (!businessName.trim()) return;
    console.log("Nama bisnis:", businessName);

    // lanjut ke step berikutnya
    router.push("/survey2");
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
      <Text style={styles.title}>Nama bisnis kamu apa?</Text>

      {/* INPUT */}
      <TextInput
        placeholder="Nama Bisnis"
        value={businessName}
        onChangeText={setBusinessName}
        style={styles.input}
      />

      {/* BUTTON */}
      <TouchableOpacity
        style={[styles.button, { opacity: businessName.trim() ? 1 : 0.5 }]}
        onPress={handleNext}
        disabled={!businessName.trim()}
      >
        <Text style={styles.buttonText}>Lanjut</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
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
    fontSize: 22,
    fontWeight: "400",
    color: "#111",
    marginBottom: 10,
    marginTop: 40,
    alignSelf: "flex-start",
  },

  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 24,
  },

  input: {
    width: "100%",
    height: 52,
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 30,
    marginTop: 20,
  },

  button: {
    width: "100%",
    height: 52,
    backgroundColor: "#D11A2A",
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
