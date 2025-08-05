import { router } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function EkspresService() {
  return (
    <View style={styles.screen}>
      {/* Status bar transparan */}
      <StatusBar backgroundColor="transparent" translucent barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Kembali</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Layanan Ekspres</Text>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.serviceCard}>
            <Image source={require('../../assets/images/logo-laundry.png')} style={styles.serviceLogo} />
            <Text style={styles.serviceTitle}>Cuci Ekspres</Text>
            <Text style={styles.description}>
              Layanan cuci cepat untuk kebutuhan mendesak. Pakaian akan 
              dicuci, dikeringkan, dan disetrika dalam waktu singkat.
            </Text>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>Rp 12.000/item</Text>
              <Text style={styles.duration}>3-6 jam</Text>
            </View>
          </View>

          <View style={styles.featuresContainer}>
            <Text style={styles.featuresTitle}>Fitur Layanan:</Text>
            <View style={styles.feature}>
              <Text style={styles.featureText}>• Proses cuci cepat dengan mesin modern</Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureText}>• Pengeringan dengan suhu optimal</Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureText}>• Setrika cepat dengan hasil maksimal</Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureText}>• Pengemasan rapi</Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureText}>• Pick-up & delivery gratis</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.orderButton}
            onPress={() => router.push({
              pathname: '/checkout',
              params: {
                serviceName: 'Cuci Ekspres',
                price: 'Rp 12.000/item',
                duration: '3-6 jam'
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
    paddingTop: 50, // agar tidak bertabrakan dengan status bar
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
    marginBottom: 15,
  },
  feature: {
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    color: '#666',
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
