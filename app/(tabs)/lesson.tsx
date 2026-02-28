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

export default function LessonScreen() {
  // Data untuk lesson cards
  const lessonData = [
    {
      id: 1,
      title: "Dasar Keuangan Bisnis",
      mentor: "Rina",
      description: "Sukses butuh perjuangan, jangan sendirian. Rina siap menemani, ayo lanjutkan belajar!",
      progress: 75,
      buttonText: "Lanjut Belajar",
      buttonType: "continue",
      image: null, // Tempat untuk gambar nanti
    },
    {
      id: 2,
      title: "Cashflow",
      mentor: "Dina",
      description: "Sukses butuh perjuangan, jangan sendirian. Dina siap menemani, ayo lanjutkan belajar!",
      progress: 0,
      buttonText: "Mulai Belajar",
      buttonType: "start",
      image: null,
    },
    {
      id: 3,
      title: "Pajak Usaha",
      mentor: "Mina",
      description: "Sukses butuh perjuangan, jangan sendirian. Mina siap menemani, ayo lanjutkan belajar!",
      progress: 0,
      buttonText: "Mulai Belajar",
      buttonType: "start",
      image: null,
    },
    {
      id: 4,
      title: "Investasi",
      mentor: "Nina",
      description: "Sukses butuh perjuangan, jangan sendirian. Nina siap menemani, ayo lanjutkan belajar!",
      progress: 0,
      buttonText: "Mulai Belajar",
      buttonType: "start",
      image: null,
    },
  ];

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
          <Text style={styles.headerTitle}>Explore Lesson</Text>
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* GREETING CARD */}
        <LinearGradient
          colors={["#5B2C6F", "#2C3E50"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.greetingCard}
        >
          <View style={styles.greetingContent}>
            <Text style={styles.greetingTitle}>Halo, Gloria! 👋</Text>
            <Text style={styles.greetingText}>
            Sudah siap belajar hari ini? Aku temenin ya!
            </Text>
          </View>
          <View style={styles.greetingAvatar}>
            <Text style={styles.greetingAvatarText}>🤗</Text>
          </View>
        </LinearGradient>

        {/* CATEGORY FILTER */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoryContainer}
          contentContainerStyle={styles.categoryContent}
        >
          <TouchableOpacity style={[styles.categoryChip, styles.categoryChipActive]}>
            <Text style={[styles.categoryText, styles.categoryTextActive]}>Semua</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryChip}>
            <Text style={styles.categoryText}>Dasar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryChip}>
            <Text style={styles.categoryText}>Cashflow</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryChip}>
            <Text style={styles.categoryText}>Pajak</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryChip}>
            <Text style={styles.categoryText}>Investasi</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryChip}>
            <Text style={styles.categoryText}>Lanjutan</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* LESSON CARDS */}
        <View style={styles.lessonContainer}>
          {lessonData.map((lesson) => (
            <View key={lesson.id} style={styles.lessonCard}>
              {/* IMAGE PLACEHOLDER - GANTI DENGAN GAMBAR NANTI */}
              <View style={styles.imagePlaceholder}>
                {/* TEMPAT UNTUK GAMBAR - TINGGAL GANTI DENGAN <Image> */}
                <View style={styles.avatarCircle}>
                  <Text style={styles.avatarText}>
                    {lesson.mentor.charAt(0)}
                  </Text>
                </View>
                <Text style={styles.mentorBadge}>{lesson.mentor}</Text>
              </View>

              {/* CONTENT */}
              <View style={styles.lessonContent}>
                <Text style={styles.lessonTitle}>{lesson.title}</Text>
                <Text style={styles.lessonDescription} numberOfLines={2}>
                  {lesson.description}
                </Text>

                {/* PROGRESS BAR (only for lesson with progress) */}
                {lesson.progress > 0 && (
                  <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                      <View 
                        style={[
                          styles.progressFill, 
                          { width: `${lesson.progress}%` }
                        ]} 
                      />
                    </View>
                    <Text style={styles.progressText}>{lesson.progress}%</Text>
                  </View>
                )}

                {/* BUTTON */}
                <TouchableOpacity 
                  style={[
                    styles.lessonButton,
                    lesson.buttonType === "continue" && styles.continueButton
                  ]}
                >
                  <Text 
                    style={[
                      styles.lessonButtonText,
                      lesson.buttonType === "continue" && styles.continueButtonText
                    ]}
                  >
                    {lesson.buttonText}
                  </Text>
                  <Ionicons 
                    name={lesson.buttonType === "continue" ? "arrow-forward" : "play"} 
                    size={16} 
                    color={lesson.buttonType === "continue" ? "#4F7CD1" : "#fff"} 
                  />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* RECOMMENDATION SECTION */}
        <View style={styles.recommendationSection}>
          <Text style={styles.recommendationTitle}>Rekomendasi Untukmu</Text>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.recommendationScroll}
          >
            {[1, 2, 3].map((item) => (
              <TouchableOpacity key={item} style={styles.recommendationCard}>
                <View style={styles.recommendationImagePlaceholder}>
                  <Ionicons name="play-circle" size={32} color="#FBC531" />
                </View>
                <Text style={styles.recommendationCardTitle}>Financial Planning</Text>
                <Text style={styles.recommendationCardMentor}>Budi Santoso</Text>
                <View style={styles.recommendationXP}>
                  <Ionicons name="flash" size={12} color="#FBC531" />
                  <Text style={styles.recommendationXPText}>50 XP</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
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
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
    justifyContent: "center",
    alignItems: "center",
  },

  // Greeting Card
  greetingCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  greetingContent: {
    flex: 1,
  },
  greetingTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 4,
  },
  greetingText: {
    color: "#ddd",
    fontSize: 14,
    lineHeight: 20,
  },
  greetingAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  greetingAvatarText: {
    fontSize: 30,
  },

  // Category Filter
  categoryContainer: {
    marginBottom: 20,
  },
  categoryContent: {
    gap: 10,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: "#4F7CD1",
  },
  categoryText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  categoryTextActive: {
    fontWeight: "700",
  },

  // Lesson Cards
  lessonContainer: {
    gap: 16,
    marginBottom: 24,
  },
  lessonCard: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 20,
    overflow: "hidden",
    flexDirection: "row",
    padding: 16,
  },
  
  // IMAGE PLACEHOLDER - TEMPAT UNTUK GAMBAR NANTI
  imagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: "rgba(79, 124, 209, 0.3)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    position: "relative",
  },
  avatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#FBC531",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#000",
  },
  mentorBadge: {
    position: "absolute",
    bottom: -8,
    backgroundColor: "#4F7CD1",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },

  lessonContent: {
    flex: 1,
  },
  lessonTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  lessonDescription: {
    color: "#aaa",
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 12,
  },

  // Progress Bar
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 3,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#4F7CD1",
    borderRadius: 3,
  },
  progressText: {
    color: "#4F7CD1",
    fontSize: 12,
    fontWeight: "600",
  },

  // Button
  lessonButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#4F7CD1",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 30,
    alignSelf: "flex-start",
  },
  continueButton: {
    backgroundColor: "rgba(79, 124, 209, 0.2)",
  },
  lessonButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  continueButtonText: {
    color: "#4F7CD1",
  },

  // Recommendation Section
  recommendationSection: {
    marginBottom: 30,
  },
  recommendationTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },
  recommendationScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  recommendationCard: {
    width: 140,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: 12,
    marginRight: 12,
  },
  recommendationImagePlaceholder: {
    width: "100%",
    height: 100,
    backgroundColor: "rgba(251, 197, 49, 0.2)",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  recommendationCardTitle: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 2,
  },
  recommendationCardMentor: {
    color: "#aaa",
    fontSize: 12,
    marginBottom: 6,
  },
  recommendationXP: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  recommendationXPText: {
    color: "#FBC531",
    fontSize: 12,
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