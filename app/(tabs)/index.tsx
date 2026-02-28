import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function HomeScreen() {
  const [showStreak, setShowStreak] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Selamat datang,</Text>
            <Text style={styles.name}>Gloria!</Text>
          </View>

          <View style={styles.headerIcons}>
            <TouchableOpacity onPress={() => setShowStreak(true)}>
              <Ionicons name="flash-outline" size={26} color="#fff" />
            </TouchableOpacity>
            <Ionicons name="notifications-outline" size={26} color="#fff" />
          </View>
        </View>

        {/* HERO CARD */}
        <LinearGradient
          colors={["#5B2C6F", "#2C3E50"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          <View style={styles.heroRow}>
            <Image
              source={require("../../assets/images/avatar.png")}
              style={styles.avatar}
            />

            <View style={styles.heroContent}>
              <Text style={styles.heroTitle}>Apa kamu sudah siap?</Text>
              <Text style={styles.heroDesc}>
                Bawa bisnismu ke level baru bersama Elve, teman perjalanan
                suksesmu!
              </Text>

              <TouchableOpacity style={styles.heroButton}>
                <Ionicons name="play" size={14} color="#fff" />
                <Text style={styles.heroButtonText}>Mulai Sekarang</Text>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>

        {/* STATS ROW */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Image
              source={require("../../assets/images/star.png")}
              style={styles.statIcon}
            />
            <View>
              <Text style={styles.statValue}>1000 XP</Text>
              <Text style={styles.statLabel}>Total Poin</Text>
            </View>
          </View>

          <View style={[styles.statCard, styles.coinCard]}>
            <Image
              source={require("../../assets/images/koin.png")}
              style={styles.statIcon}
            />
            <View>
              <Text style={styles.statValue}>200</Text>
              <Text style={styles.statLabel}>Koin</Text>
            </View>
          </View>
        </View>

        {/* LAYANAN BISNIS */}
        <Text style={styles.sectionTitle}>Layanan Bisnis</Text>
        <View style={styles.serviceRow}>
          <View style={styles.serviceCard}>
            <Text style={styles.proBadge}>Pro</Text>
            <Image
              source={require("../../assets/images/elve.png")}
              style={styles.serviceImage}
            />
            <Text style={styles.serviceText}>Chat Elve</Text>
          </View>

          <View style={styles.serviceCard}>
            <Text style={styles.proBadge}>Pro</Text>
            <Image
              source={require("../../assets/images/book.png")}
              style={styles.serviceImage}
            />
            <Text style={styles.serviceText}>Track Keuangan</Text>
          </View>
        </View>

        {/* SPECIAL SECTION */}
        <Text style={styles.sectionTitle}>Special Untuk Kamu</Text>
        <Image
          source={require("../../assets/images/banner.png")}
          style={styles.specialImage}
        />

        {/* DISCLAIMER */}
        <View style={styles.disclaimerWrapper}>
          <View style={styles.divider} />
          <Text style={styles.disclaimerText}>
            <Text style={styles.disclaimerTitle}>Disclaimer:</Text>
            {" "}Konten ini bersifat edukatif dan bukan merupakan saran keuangan.
            Untuk keputusan finansial, harap konsultasikan dengan profesional
            yang berkompeten.
          </Text>
        </View>
      </ScrollView>

      {/* STREAK MODAL */}
      <Modal visible={showStreak} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.streakCard}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowStreak(false)}
            >
              <Ionicons name="close" size={22} color="#000" />
            </TouchableOpacity>

            <Text style={styles.streakTitle}>Streak Belajar Kamu</Text>

            <View style={styles.streakRow}>
              <Text style={styles.streakNumber}>20</Text>
              <Text style={styles.streakHari}>Hari</Text>
              <Ionicons name="flash" size={50} color="#C91C2D" />
            </View>

            {/* DAYS CIRCLE */}
            <View style={styles.daysContainer}>
              {["S", "S", "R", "K", "J", "S", "M"].map((day, index) => (
                <View
                  key={index}
                  style={[
                    styles.dayCircle,
                    index === 0 && styles.activeDayCircle,
                  ]}
                />
              ))}
            </View>

            <Text style={styles.rewardTitle}>Reward untuk kamu!</Text>

            <View style={styles.rewardBox}>
              <Text style={styles.rewardXP}>⭐ 30 XP</Text>
            </View>

            <Text style={styles.rewardDesc}>
              Kumpulkan poin dan dapatkan hadiahnya
            </Text>

            <TouchableOpacity style={styles.claimButton}>
              <Text style={styles.claimButtonText}>Klaim Sekarang!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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

  // Header Styles
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  welcome: {
    color: "#fff",
    fontSize: 18,
    opacity: 0.8,
  },
  name: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "700",
  },
  headerIcons: {
    flexDirection: "row",
    gap: 16,
  },

  // Hero Card Styles
  heroCard: {
    borderRadius: 24,
    padding: 16,
    marginBottom: 20,
  },
  heroRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 110,
    height: 160,
    resizeMode: "contain",
  },
  heroContent: {
    flex: 1,
    paddingLeft: 12,
  },
  heroTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  heroDesc: {
    color: "#ddd",
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 12,
  },
  heroButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.35)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: "flex-end",
    gap: 4,
  },
  heroButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },

  // Stats Row Styles
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  statCard: {
    width: "48%",
    backgroundColor: "#4F7CD1",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  coinCard: {
    backgroundColor: "#E63946",
  },
  statIcon: {
    width: 36,
    height: 36,
    resizeMode: "contain",
  },
  statValue: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  statLabel: {
    color: "#fff",
    fontSize: 12,
    opacity: 0.9,
  },

  // Section Title
  sectionTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
  },

  // Service Cards Styles
  serviceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  serviceCard: {
    width: "48%",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 20,
    padding: 16,
    alignItems: "center",
    position: "relative",
    height: 160,
    justifyContent: "center",
  },
  serviceImage: {
    width: 70,
    height: 70,
    resizeMode: "contain",
    marginBottom: 8,
  },
  serviceText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  proBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#FBC531",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: "700",
    color: "#000",
    overflow: "hidden",
  },

  // Special Image Styles
  specialImage: {
    width: "100%",
    height: 180,
    resizeMode: "cover",
    borderRadius: 16,
    marginBottom: 20,
  },

  // Disclaimer Styles
  disclaimerWrapper: {
    marginTop: 10,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.2)",
    marginBottom: 16,
  },
  disclaimerText: {
    fontSize: 13,
    color: "#aaa",
    textAlign: "center",
    lineHeight: 20,
  },
  disclaimerTitle: {
    fontWeight: "700",
    color: "#fff",
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  streakCard: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 28,
    padding: 24,
    position: "relative",
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  streakTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
    textAlign: "center",
  },
  streakRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginBottom: 20,
  },
  streakNumber: {
    fontSize: 52,
    fontWeight: "800",
  },
  streakHari: {
    fontSize: 18,
    color: "#666",
  },
  daysContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#C91C2D",
    padding: 16,
    borderRadius: 20,
    marginBottom: 20,
  },
  dayCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  activeDayCircle: {
    backgroundColor: "#F7A7A3",
  },
  rewardTitle: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  rewardBox: {
    alignSelf: "center",
    backgroundColor: "#FBC531",
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 30,
    marginBottom: 8,
  },
  rewardXP: {
    fontWeight: "700",
    fontSize: 16,
  },
  rewardDesc: {
    textAlign: "center",
    fontSize: 13,
    color: "#777",
    marginBottom: 20,
  },
  claimButton: {
    backgroundColor: "#C91C2D",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },
  claimButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});