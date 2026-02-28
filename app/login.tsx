import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useRouter } from "expo-router";
export default function LoginScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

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

      {/* Title */}
      <Text style={styles.title}>Sign In</Text>
      <Text style={styles.subtitle}>Masuk ke akun Anda</Text>

      {/* Email */}
      <View style={styles.inputBox}>
        <TextInput placeholder="Email" style={styles.input} />
      </View>

      {/* Password */}
      <View style={styles.inputBox}>
        <TextInput
          placeholder="Password"
          secureTextEntry={!showPassword}
          style={styles.input}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? "eye-off-outline" : "eye-outline"}
            size={20}
            color="#999"
          />
        </TouchableOpacity>
      </View>

      {/* Remember + Forgot */}
      <View style={styles.row}>
        <Text style={styles.remember}>Ingat saya</Text>
        <TouchableOpacity>
          <Text style={styles.forgot}>Lupa password?</Text>
        </TouchableOpacity>
      </View>

      {/* Login Button */}
      <TouchableOpacity style={styles.loginBtn} onPress={() => router.push("/welcome")}>
        <Text style={styles.loginText}>Masuk</Text>
      </TouchableOpacity>

      {/* Divider */}
      <Text style={styles.or}>atau</Text>

      {/* Google */}
      <TouchableOpacity style={styles.socialBtn}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/2991/2991148.png",
          }}
          style={styles.socialIcon}
        />
        <Text style={styles.socialText}>Masuk dengan Google</Text>
      </TouchableOpacity>

      {/* Facebook */}
      <TouchableOpacity style={styles.socialBtn}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
          }}
          style={styles.socialIcon}
        />
        <Text style={styles.socialText}>Masuk dengan Facebook</Text>
      </TouchableOpacity>

      {/* Register */}
      <View style={styles.registerRow}>
        <Text style={{ color: "#777" }}>Belum punya akun? </Text>
        <TouchableOpacity onPress={() => router.push("/register")}>
        <Text style={{ color: "#1D4ED8", fontWeight: "600" }}>Daftar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 30,
    marginTop: 60,
  },

  logoContainer: {
    marginTop: 40,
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
    fontSize: 28,
    fontWeight: "600",
    marginTop: 10,
  },
  subtitle: {
    color: "#888",
    marginBottom: 25,
  },

  inputBox: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 9,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    elevation: 2,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },

  row: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  remember: {
    color: "#777",
  },
  forgot: {
    color: "#1D4ED8",
    fontWeight: "500",
  },

  loginBtn: {
    width: "100%",
    backgroundColor: "#C81D25",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    elevation: 4,
  },
  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  or: {
    marginVertical: 15,
    color: "#777",
  },

  socialBtn: {
    width: "100%",
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    elevation: 2,
  },
  socialIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  socialText: {
    fontSize: 14,
    fontWeight: "500",
  },

  registerRow: {
    flexDirection: "row",
    marginTop: 10,
  },
});
