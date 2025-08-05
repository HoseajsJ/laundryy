import { router } from 'expo-router';
import React from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export const options = {
  headerShown: false,
};

export default function KarpetService() {
  return (
    <View style={styles.screen}>
      <StatusBar backgroundColor="transparent" translucent barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Kembali</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Layanan Karpet</Text>
        </View>

        {/* KONTEN UTAMA */}
        <View style={styles.content}>
          {/* Kartu Layanan */}
          <View style={styles.serviceCard}>
            <Image
              source={require('../../assets/images/logo-laundry.png')}
              style={styles.serviceLogo}
            />
            <Text style={styles.serviceTitle}>Cuci Karpet</Text>
            <Text style={styles.description}>
              Layanan khusus untuk membersihkan karpet dengan teknologi deep
              cleaning yang menghilangkan noda dan bau.
            </Text>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>Rp 25.000/m²</Text>
              <Text style={styles.duration}>3-5 hari</Text>
            </View>
          </View>

          {/* Fitur Layanan */}
          <View style={styles.featuresContainer}>
            <Text style={styles.featuresTitle}>Fitur Layanan:</Text>
            <Text style={styles.featureText}>• Deep cleaning dengan mesin khusus</Text>
            <Text style={styles.featureText}>• Penghilangan noda membandel</Text>
            <Text style={styles.featureText}>• Anti bakteri dan anti jamur</Text>
            <Text style={styles.featureText}>• Pengeringan optimal</Text>
            <Text style={styles.featureText}>• Pick-up & delivery gratis</Text>
          </View>

          {/* Tombol Pesan */}
          <TouchableOpacity 
            style={styles.orderButton}
            onPress={() => router.push({
              pathname: '/checkout',
              params: {
                serviceName: 'Cuci Karpet',
                price: 'Rp 25.000/m²',
                duration: '3-5 hari'
              }
            })}
          >
            <Text style={styles.orderButtonText}>Pesan Sekarang</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingTop: 50, // aman dari notch
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    marginBottom: 10,
  },
  backText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  content: {
    padding: 20,
  },
  serviceCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  serviceLogo: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginBottom: 15,
  },
  serviceTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 15,
    textAlign: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  duration: {
    fontSize: 14,
    color: '#999',
  },
  featuresContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  featureText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
  },
  orderButton: {
    backgroundColor: '#FFD700',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  orderButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
});
