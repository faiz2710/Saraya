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

export default function RewardScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Reward</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* KOIN CARD */}
        <LinearGradient
          colors={["#5B2C6F", "#2C3E50"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.coinCard}
        >
          <Text style={styles.coinLabel}>Koin Kamu</Text>
          
          <View style={styles.coinRow}>
            <Text style={styles.coinAmount}>200</Text>
            <Image
              source={require("../../assets/images/koin.png")}
              style={styles.coinIcon}
            />
          </View>

          <TouchableOpacity style={styles.claimButton}>
            <Text style={styles.claimButtonText}>Klaim Hadiah</Text>
          </TouchableOpacity>

          <Text style={styles.challengeText}>
            Ikuti tantangan dan dapatkan hadiahnya!
          </Text>
        </LinearGradient>

        {/* DIVIDER */}
        <View style={styles.divider} />

        {/* TANTANGAN HARIAN */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Tantangan Harian</Text>
          <View style={styles.sectionBadge}>
            <Ionicons name="flash" size={16} color="#C91C2D" />
            <Text style={styles.badgeText}>50</Text>
            <Ionicons name="flash" size={16} color="#C91C2D" />
            <Text style={styles.badgeText}>1</Text>
          </View>
        </View>

        {/* CHALLENGE CARDS */}
        <View style={styles.challengeGrid}>
          {/* CARD 1 */}
          <View style={styles.challengeCard}>
            <View style={styles.challengeIcon}>
              <Ionicons name="star" size={24} color="#FBC531" />
            </View>
            <Text style={styles.challengeCardTitle}>Dapatkan 30 XP</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: "60%" }]} />
            </View>
            <Text style={styles.progressText}>0/30 XP</Text>
            <TouchableOpacity style={styles.startButton}>
              <Text style={styles.startButtonText}>Mulai</Text>
            </TouchableOpacity>
          </View>

          {/* CARD 2 */}
          <View style={styles.challengeCard}>
            <View style={styles.challengeIcon}>
              <Ionicons name="help-circle" size={24} color="#4F7CD1" />
            </View>
            <Text style={styles.challengeCardTitle}>Selesaikan 10 pertanyaan kuis</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: "30%" }]} />
            </View>
            <Text style={styles.progressText}>0/10</Text>
            <TouchableOpacity style={styles.startButton}>
              <Text style={styles.startButtonText}>Mulai</Text>
            </TouchableOpacity>
          </View>

          {/* CARD 3 */}
          <View style={styles.challengeCard}>
            <View style={styles.challengeIcon}>
              <Ionicons name="time" size={24} color="#E63946" />
            </View>
            <Text style={styles.challengeCardTitle}>Belajar selama 5 menit</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: "0%" }]} />
            </View>
            <Text style={styles.progressText}>0/5 menit</Text>
            <TouchableOpacity style={styles.startButton}>
              <Text style={styles.startButtonText}>Mulai</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* KUIS MINGGUAN */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Kuis Mingguan</Text>
          <View style={styles.weeklyBadge}>
            <Ionicons name="card" size={16} color="#FBC531" />
            <Text style={styles.badgeText}>150</Text>
          </View>
        </View>

        <View style={styles.weeklyCard}>
          <View style={styles.weeklyRow}>
            <Ionicons name="trophy" size={32} color="#FBC531" />
            <View style={styles.weeklyContent}>
              <Text style={styles.weeklyTitle}>
                Ikut kuis, dapatkan tambahan XP
              </Text>
              <View style={styles.weeklyProgress}>
                <Text style={styles.weeklyProgressText}>10</Text>
                <Ionicons name="flash" size={16} color="#C91C2D" />
              </View>
            </View>
          </View>
          
          <TouchableOpacity style={styles.weeklyButton}>
            <Text style={styles.weeklyButtonText}>Ikuti Kuis</Text>
          </TouchableOpacity>
        </View>

        {/* DISCLAIMER */}
        <View style={styles.disclaimerWrapper}>
          <View style={styles.dividerLight} />
          <Text style={styles.disclaimerText}>
            Disclaimer: Konten ini bersifat edukatif yang membantu orang-orang 
            untuk meningkatkan kemampuan mereka.
          </Text>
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
    paddingBottom: 30,
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },

  // Coin Card
  coinCard: {
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    marginBottom: 20,
  },
  coinLabel: {
    color: "#fff",
    fontSize: 16,
    opacity: 0.9,
    marginBottom: 12,
  },
  coinRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 20,
  },
  coinAmount: {
    color: "#fff",
    fontSize: 48,
    fontWeight: "800",
  },
  coinIcon: {
    width: 40,
    height: 40,
    resizeMode: "contain",
  },
  claimButton: {
    backgroundColor: "#FBC531",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 30,
    marginBottom: 12,
  },
  claimButtonText: {
    color: "#000",
    fontWeight: "700",
    fontSize: 16,
  },
  challengeText: {
    color: "#ddd",
    fontSize: 14,
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.2)",
    marginVertical: 20,
  },
  dividerLight: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginBottom: 16,
  },

  // Section Header
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
  sectionBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  weeklyBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(251, 197, 49, 0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  badgeText: {
    color: "#fff",
    fontWeight: "600",
    marginRight: 4,
  },

  // Challenge Grid
  challengeGrid: {
    gap: 16,
    marginBottom: 24,
  },
  challengeCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: 16,
  },
  challengeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  challengeCardTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#4F7CD1",
    borderRadius: 4,
  },
  progressText: {
    color: "#aaa",
    fontSize: 12,
    marginBottom: 12,
  },
  startButton: {
    backgroundColor: "rgba(79, 124, 209, 0.3)",
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
  },
  startButtonText: {
    color: "#4F7CD1",
    fontWeight: "600",
    fontSize: 14,
  },

  // Weekly Card
  weeklyCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
  },
  weeklyRow: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 16,
  },
  weeklyContent: {
    flex: 1,
  },
  weeklyTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  weeklyProgress: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  weeklyProgressText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  weeklyButton: {
    backgroundColor: "#FBC531",
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },
  weeklyButtonText: {
    color: "#000",
    fontWeight: "700",
    fontSize: 16,
  },

  // Disclaimer
  disclaimerWrapper: {
    marginTop: 10,
  },
  disclaimerText: {
    color: "#aaa",
    fontSize: 13,
    textAlign: "center",
    lineHeight: 20,
  },
});