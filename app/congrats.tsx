import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  StatusBar 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const SuccessScreen = () => {
  const route = useRouter();
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#B71C1C" />
      
      {/* Header Section (Merah dengan lengkungan) */}
      <View style={styles.headerBackground}>
        <View style={styles.imageContainer}>
          <Image 
            source={require('../assets/images/foto.png')} 
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* Content Section */}
      <View style={styles.content}>
        <Text style={styles.title}>Congratulations!</Text>
        
        <Text style={styles.subtitle}>
          Terima kasih sudah mengisi survei.{"\n"}
          Mulai belajar dan raih hadiah untuk berkembang lebih cepat!
        </Text>
      </View>

      {/* Footer Section (Button) */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Rekomendasi kelas untuk kamu sudah siap</Text>
        <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={() => route.push("/(tabs)")}>
          <Text style={styles.buttonText}>Belajar Sekarang!</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  headerBackground: {
    backgroundColor: '#B71C1C', // Warna merah gelap sesuai gambar
    height: '40%',
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 20,
  },
  imageContainer: {
    marginBottom: -50,
  },
  illustration: {
    width: 300,
    height: 250,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#B71C1C',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 16,
    color: '#333333',
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: 30,
    paddingBottom: 40,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#B71C1C',
    width: '100%',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    elevation: 5, // Shadow untuk Android
    shadowColor: '#000', // Shadow untuk iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SuccessScreen;