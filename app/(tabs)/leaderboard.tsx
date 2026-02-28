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

export default function LeaderboardScreen() {
  // Dummy data leaderboard
  const leaderboardData = [
    { id: 1, name: "Gloria Mairani", xp: 1875, isCurrentUser: true },
    { id: 2, name: "Alexander Wijaya", xp: 1820, isCurrentUser: false },
    { id: 3, name: "Budi Santoso", xp: 1790, isCurrentUser: false },
    { id: 4, name: "Clara Angelina", xp: 1650, isCurrentUser: false },
    { id: 5, name: "David Hermawan", xp: 1580, isCurrentUser: false },
    { id: 6, name: "Elisabeth Tan", xp: 1520, isCurrentUser: false },
    { id: 7, name: "Felix Gunawan", xp: 1480, isCurrentUser: false },
    { id: 8, name: "Gita Prameswari", xp: 1420, isCurrentUser: false },
  ];

  // Ambil top 3 untuk podium
  const topThree = leaderboardData.slice(0, 3);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* PAGE TITLE */}
        <Text style={styles.pageTitle}>Leaderboard</Text>

        {/* MONTH SELECTOR */}
        <TouchableOpacity style={styles.monthSelector}>
          <Text style={styles.monthText}>Desember</Text>
          <Ionicons name="chevron-down" size={20} color="#fff" />
        </TouchableOpacity>

        {/* CHALLENGE CARD */}
        <LinearGradient
          colors={["#5B2C6F", "#2C3E50"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.challengeCard}
        >
          <Text style={styles.challengeTitle}>
            Masuk 3 besar dan dapatkan hadiah!
          </Text>
          
          <View style={styles.timerContainer}>
            <View style={styles.timerIcon}>
              <Ionicons name="timer-outline" size={28} color="#FBC531" />
            </View>
            <Text style={styles.timerText}>30:00:00</Text>
          </View>

          <View style={styles.prizeContainer}>
            <View style={styles.prizeItem}>
              <Ionicons name="star" size={20} color="#FBC531" />
              <Text style={styles.prizeText}>500 XP</Text>
            </View>
            <View style={styles.prizeItem}>
              <Ionicons name="gift" size={20} color="#FBC531" />
              <Text style={styles.prizeText}>Premium 1 Bulan</Text>
            </View>
          </View>
        </LinearGradient>

        {/* PODIUM TOP 3 */}
        <View style={styles.podiumContainer}>
          {/* Position 2 */}
          <View style={[styles.podiumItem, styles.podiumSecond]}>
            <View style={styles.podiumAvatarContainer}>
              <View style={[styles.podiumAvatar, { backgroundColor: "#C0C0C0" }]}>
                <Text style={styles.podiumAvatarText}>AW</Text>
              </View>
              <View style={styles.podiumBadge}>
                <Text style={styles.podiumBadgeText}>2</Text>
              </View>
            </View>
            <Text style={styles.podiumName} numberOfLines={1}>
              {topThree[1]?.name || "Alexander"}
            </Text>
            <Text style={styles.podiumXP}>{topThree[1]?.xp || 1820} XP</Text>
          </View>

          {/* Position 1 */}
          <View style={[styles.podiumItem, styles.podiumFirst]}>
            <View style={styles.crownContainer}>
              <Ionicons name="star" size={28} color="#FBC531" />
            </View>
            <View style={styles.podiumAvatarContainer}>
              <View style={[styles.podiumAvatar, { backgroundColor: "#FBC531" }]}>
                <Text style={styles.podiumAvatarText}>GM</Text>
              </View>
              <View style={[styles.podiumBadge, styles.firstPlaceBadge]}>
                <Text style={styles.podiumBadgeText}>1</Text>
              </View>
            </View>
            <Text style={styles.podiumName} numberOfLines={1}>
              {topThree[0]?.name || "Gloria"}
            </Text>
            <Text style={styles.podiumXP}>{topThree[0]?.xp || 1875} XP</Text>
          </View>

          {/* Position 3 */}
          <View style={[styles.podiumItem, styles.podiumThird]}>
            <View style={styles.podiumAvatarContainer}>
              <View style={[styles.podiumAvatar, { backgroundColor: "#CD7F32" }]}>
                <Text style={styles.podiumAvatarText}>BS</Text>
              </View>
              <View style={styles.podiumBadge}>
                <Text style={styles.podiumBadgeText}>3</Text>
              </View>
            </View>
            <Text style={styles.podiumName} numberOfLines={1}>
              {topThree[2]?.name || "Budi"}
            </Text>
            <Text style={styles.podiumXP}>{topThree[2]?.xp || 1790} XP</Text>
          </View>
        </View>

        {/* LEADERBOARD LIST */}
        <View style={styles.leaderboardList}>
          {/* List Header */}
          <View style={styles.listHeader}>
            <Text style={[styles.listHeaderText, { flex: 0.5 }]}>#</Text>
            <Text style={[styles.listHeaderText, { flex: 2 }]}>Nama</Text>
            <Text style={[styles.listHeaderText, { flex: 1, textAlign: 'right' }]}>XP</Text>
          </View>

          {/* List Items */}
          {leaderboardData.map((user, index) => (
            <View 
              key={user.id} 
              style={[
                styles.listItem,
                user.isCurrentUser && styles.currentUserItem
              ]}
            >
              <Text style={[
                styles.rankText,
                index < 3 && styles.topRankText,
                index === 0 && styles.goldText,
                index === 1 && styles.silverText,
                index === 2 && styles.bronzeText,
              ]}>
                {index + 1}
              </Text>
              
              <View style={styles.userInfo}>
                <View style={styles.avatarSmall}>
                  <Text style={styles.avatarSmallText}>
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </Text>
                </View>
                <Text style={styles.userName}>{user.name}</Text>
              </View>
              
              <View style={styles.xpContainer}>
                <Ionicons name="flash" size={16} color="#FBC531" />
                <Text style={styles.xpText}>{user.xp}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* YOUR RANK CARD (if not in top list) */}
        <View style={styles.yourRankCard}>
          <Text style={styles.yourRankTitle}>Peringkat Kamu</Text>
          <View style={styles.yourRankContent}>
            <View style={styles.yourRankLeft}>
              <View style={styles.yourRankBadge}>
                <Text style={styles.yourRankNumber}>8</Text>
              </View>
              <View style={styles.yourRankAvatar}>
                <Text style={styles.yourRankAvatarText}>GM</Text>
              </View>
              <View>
                <Text style={styles.yourRankName}>Gloria Mairani</Text>
                <Text style={styles.yourRankXP}>1420 XP</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.boostButton}>
              <Ionicons name="rocket" size={18} color="#fff" />
              <Text style={styles.boostButtonText}>Boost</Text>
            </TouchableOpacity>
          </View>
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

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 10,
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

  // Page Title
  pageTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 16,
  },

  // Month Selector
  monthSelector: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(255,255,255,0.1)",
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 30,
    marginBottom: 20,
  },
  monthText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  // Challenge Card
  challengeCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 30,
  },
  challengeTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },
  timerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  timerIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },
  timerText: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: 2,
  },
  prizeContainer: {
    flexDirection: "row",
    gap: 16,
  },
  prizeItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  prizeText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },

  // Podium
  podiumContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    gap: 10,
    marginBottom: 30,
    paddingHorizontal: 10,
    marginTop: 25,
  },
  podiumItem: {
    alignItems: "center",
    flex: 1,
  },
  podiumFirst: {
    transform: [{ translateY: -20 }],
  },
  podiumSecond: {
    transform: [{ translateY: -5 }],
  },
  podiumThird: {
    transform: [{ translateY: 0 }],
  },
  crownContainer: {
    position: "absolute",
    top: -30,
  },
  podiumAvatarContainer: {
    position: "relative",
    marginBottom: 8,
  },
  podiumAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#fff",
  },
  podiumAvatarText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
  },
  podiumBadge: {
    position: "absolute",
    bottom: -5,
    right: -5,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#0C2A5A",
  },
  firstPlaceBadge: {
    backgroundColor: "#FBC531",
  },
  podiumBadgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  podiumName: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 4,
  },
  podiumXP: {
    color: "#FBC531",
    fontSize: 12,
    fontWeight: "700",
  },

  // Leaderboard List
  leaderboardList: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 24,
    padding: 16,
    marginBottom: 20,
  },
  listHeader: {
    flexDirection: "row",
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
    marginBottom: 8,
  },
  listHeaderText: {
    color: "#aaa",
    fontSize: 14,
    fontWeight: "600",
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.05)",
  },
  currentUserItem: {
    backgroundColor: "rgba(79, 124, 209, 0.2)",
    borderRadius: 12,
    paddingHorizontal: 8,
    marginVertical: 4,
  },
  rankText: {
    flex: 0.5,
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  topRankText: {
    fontWeight: "800",
  },
  goldText: {
    color: "#FBC531",
  },
  silverText: {
    color: "#C0C0C0",
  },
  bronzeText: {
    color: "#CD7F32",
  },
  userInfo: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatarSmall: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#4F7CD1",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarSmallText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },
  userName: {
    color: "#fff",
    fontSize: 14,
    flex: 1,
  },
  xpContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 4,
  },
  xpText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },

  // Your Rank Card
  yourRankCard: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 20,
    padding: 16,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "rgba(251, 197, 49, 0.3)",
  },
  yourRankTitle: {
    color: "#FBC531",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12,
  },
  yourRankContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  yourRankLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  yourRankBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#4F7CD1",
    justifyContent: "center",
    alignItems: "center",
  },
  yourRankNumber: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
  },
  yourRankAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FBC531",
    justifyContent: "center",
    alignItems: "center",
  },
  yourRankAvatarText: {
    color: "#000",
    fontSize: 18,
    fontWeight: "700",
  },
  yourRankName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  yourRankXP: {
    color: "#aaa",
    fontSize: 12,
  },
  boostButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#4F7CD1",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 30,
  },
  boostButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },

  // Bottom Navigation
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginTop: 10,
  },
  navItem: {
    alignItems: "center",
    gap: 4,
  },
  navText: {
    color: "#aaa",
    fontSize: 10,
  },
  activeNav: {
    borderBottomWidth: 2,
    borderBottomColor: "#4F7CD1",
  },
  activeNavText: {
    color: "#4F7CD1",
    fontWeight: "600",
  },
});