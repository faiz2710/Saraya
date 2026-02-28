import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER WITH TIME */}
        <View style={styles.header}>
          <Text style={styles.timeText}>9:30</Text>
          <View style={styles.headerIcons}>
            <Ionicons name="cellular-outline" size={18} color="#fff" />
            <Ionicons name="wifi-outline" size={18} color="#fff" />
            <Ionicons name="battery-full" size={18} color="#fff" />
          </View>
        </View>

        {/* PROFILE CARD */}
        <LinearGradient
          colors={["#5B2C6F", "#2C3E50"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.profileCard}
        >
          {/* AVATAR DUMMY - PAKAI INITIALS */}
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>GM</Text>
            </View>
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Gloria Mairani</Text>
            <View style={styles.businessRow}>
              <Ionicons name="cafe-outline" size={16} color="#FBC531" />
              <Text style={styles.businessName}>Kopi Konco</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Ubah</Text>
            <Ionicons name="chevron-forward" size={16} color="#fff" />
          </TouchableOpacity>
        </LinearGradient>

        {/* STATISTICS CARDS */}
        <Text style={styles.sectionTitle}>Statistik</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: "#4F7CD1" }]}>
              <Ionicons name="book" size={24} color="#fff" />
            </View>
            <Text style={styles.statNumber}>10</Text>
            <Text style={styles.statLabel}>Lesson</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: "#E63946" }]}>
              <Ionicons name="flame" size={24} color="#fff" />
            </View>
            <Text style={styles.statNumber}>20</Text>
            <Text style={styles.statLabel}>Streak</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: "#FBC531" }]}>
              <Ionicons name="star" size={24} color="#000" />
            </View>
            <Text style={styles.statNumber}>120</Text>
            <Text style={styles.statLabel}>XP</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: "#2ECC71" }]}>
              <Ionicons name="stats-chart" size={24} color="#fff" />
            </View>
            <Text style={styles.statNumber}>70%</Text>
            <Text style={styles.statLabel}>Akurasi</Text>
          </View>
        </View>

        {/* ACCOUNT SECTION */}
        <Text style={styles.sectionTitle}>Akun</Text>
        
        <View style={styles.menuContainer}>
          {/* Detail Bisnis */}
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <View style={[styles.menuIcon, { backgroundColor: "#4F7CD1" }]}>
                <Ionicons name="business" size={20} color="#fff" />
              </View>
              <Text style={styles.menuText}>Detail Bisnis</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#aaa" />
          </TouchableOpacity>

          {/* Ubah Kata Sandi */}
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <View style={[styles.menuIcon, { backgroundColor: "#E63946" }]}>
                <Ionicons name="lock-closed" size={20} color="#fff" />
              </View>
              <Text style={styles.menuText}>Ubah Kata Sandi</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#aaa" />
          </TouchableOpacity>

          {/* Tentang Section */}
          <Text style={styles.subSectionTitle}>Tentang</Text>

          {/* Keuntungan Belajar */}
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <View style={[styles.menuIcon, { backgroundColor: "#FBC531" }]}>
                <Ionicons name="gift" size={20} color="#000" />
              </View>
              <Text style={styles.menuText}>Keuntungan Belajar di Saraya</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#aaa" />
          </TouchableOpacity>

          {/* Syarat dan Ketentuan */}
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <View style={[styles.menuIcon, { backgroundColor: "#2ECC71" }]}>
                <Ionicons name="document-text" size={20} color="#fff" />
              </View>
              <Text style={styles.menuText}>Syarat dan Ketentuan</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#aaa" />
          </TouchableOpacity>

          {/* Kebijakan Privasi */}
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <View style={[styles.menuIcon, { backgroundColor: "#9B59B6" }]}>
                <Ionicons name="shield-checkmark" size={20} color="#fff" />
              </View>
              <Text style={styles.menuText}>Kebijakan Privasi</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#aaa" />
          </TouchableOpacity>
        </View>

        {/* LOGOUT BUTTON */}
        <TouchableOpacity style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={24} color="#E63946" />
          <Text style={styles.logoutText}>Keluar</Text>
        </TouchableOpacity>

        {/* VERSION AND TAGLINE */}
        <View style={styles.footer}>
          <Text style={styles.versionText}>Version 1.1</Text>
          <Text style={styles.taglineText}>#TogetherWeShapeTheFuture</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0C2A5A",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  // Header with Time
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  timeText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  headerIcons: {
    flexDirection: "row",
    gap: 8,
  },

  // Profile Card
  profileCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#FBC531",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  avatarText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#000",
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  businessRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  businessName: {
    color: "#ddd",
    fontSize: 14,
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  editButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },

  // Section Title
  sectionTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
  },

  // Statistics Grid
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    width: "48%",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: 16,
    alignItems: "center",
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  statNumber: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 4,
  },
  statLabel: {
    color: "#aaa",
    fontSize: 14,
  },

  // Menu Container
  menuContainer: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 24,
    padding: 16,
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  menuText: {
    color: "#fff",
    fontSize: 15,
  },
  subSectionTitle: {
    color: "#FBC531",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 8,
    marginBottom: 8,
  },

  // Logout Button
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "rgba(230, 57, 70, 0.1)",
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(230, 57, 70, 0.3)",
  },
  logoutText: {
    color: "#E63946",
    fontSize: 18,
    fontWeight: "600",
  },

  // Footer
  footer: {
    alignItems: "center",
    marginBottom: 30,
  },
  versionText: {
    color: "#aaa",
    fontSize: 14,
    marginBottom: 4,
  },
  taglineText: {
    color: "#FBC531",
    fontSize: 12,
    fontWeight: "600",
  },
});