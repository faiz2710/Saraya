import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

const topics = [
  "Kelola Keuangan",
  "Akses Modal",
  "Investasi",
  "Tabungan",
  "Kelola Arus Kas",
  "Perencanaan",
  "Asuransi",
  "Menyusun Anggaran",
  "Perencanaan Ekspansi",
  "Konten",
  "Strategi KOL",
  "Pemasaran Digital",
];

export default function OnboardingEducation() {
  const [selected, setSelected] = useState<string[]>([]);
  const router = useRouter();

  const toggleSelect = (item: string) => {
    if (selected.includes(item)) {
      setSelected(selected.filter((i) => i !== item));
    } else {
      setSelected([...selected, item]);
    }
  };

  const handleNext = () => {
    if (selected.length < 3) return;
    console.log("Topik dipilih:", selected);
    router.push("/survey5");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        Apa jenis topik edukasi yang paling Anda butuhkan?
      </Text>
      <Text style={styles.subtitle}>Pilih minimal 3</Text>

      <View style={styles.grid}>
        {topics.map((item) => {
          const active = selected.includes(item);

          return (
            <View key={item} style={styles.cardWrapper}>
              {active ? (
                <LinearGradient
                  colors={["#C91C2D", "#FF3B3B"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.card}
                >
                  <TouchableOpacity
                    style={styles.touchFull}
                    onPress={() => toggleSelect(item)}
                  >
                    <Text style={styles.cardTextActive}>{item}</Text>
                  </TouchableOpacity>
                </LinearGradient>
              ) : (
                <TouchableOpacity
                  style={styles.cardDefault}
                  onPress={() => toggleSelect(item)}
                >
                  <Text style={styles.cardText}>{item}</Text>
                </TouchableOpacity>
              )}
            </View>
          );
        })}
      </View>

      {/* BUTTON */}
      <TouchableOpacity
        style={[styles.button, { opacity: selected.length >= 3 ? 1 : 0.4 }]}
        disabled={selected.length < 3}
        onPress={handleNext}
      >
        <Text style={styles.buttonText}>Lanjut</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F3F3",
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 20,
    fontWeight: "300",
    color: "#333",
    marginTop: 40,
    alignSelf: "flex-start",
  },

  subtitle: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    marginBottom: 50,
    marginTop: 20,
    alignSelf: "flex-start",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingBottom: 120,
  },

  cardWrapper: {
    width: "48%",
    marginBottom: 12,
  },

  card: {
    height: 110,
    backgroundColor: "#D91C2D",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  cardDefault: {
    height: 110,
    backgroundColor: "#C91C2D",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    opacity: 0.4,
  },

  cardActive: {
    backgroundColor: "#A51420",
    borderWidth: 2,
    borderColor: "#fff",
  },

  cardText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    paddingHorizontal: 8,
  },

  cardTextActive: {
    fontWeight: "600",
    color: "#fff",
    fontSize: 14,
    textAlign: "center",
    paddingHorizontal: 8,
  },

  touchFull: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },

  button: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    height: 52,
    backgroundColor: "#C91C2D",
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
