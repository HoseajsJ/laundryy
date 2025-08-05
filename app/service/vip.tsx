import { router } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function VIPService() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Kembali</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Layanan VIP</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.serviceCard}>
          <Image source={require('../../assets/images/VIP.png')} style={styles.serviceLogo} />
          <Text style={styles.serviceTitle}>Cuci VIP</Text>
          <Text style={styles.description}>
            Layanan premium dengan perawatan khusus untuk pakaian mahal dan 
            pakaian yang membutuhkan penanganan ekstra hati-hati.
          </Text>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>Rp 15.000/item</Text>
            <Text style={styles.duration}>Same Day</Text>
          </View>
        </View>

        <View style={styles.featuresContainer}>
          <Text style={styles.featuresTitle}>Fitur Premium:</Text>
          <View style={styles.feature}>
            <Text style={styles.featureText}>• Detergen premium khusus</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureText}>• Pencucian manual untuk item sensitif</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureText}>• Setrika dengan uap khusus</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureText}>• Pengemasan premium dengan hanger</Text>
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
              serviceName: 'Cuci VIP',
              price: 'Rp 15.000/item',
              duration: 'Same Day'
            }
          })}
        >
          <Text style={styles.orderButtonText}>Pesan Sekarang</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 60,
  },
  header: {
    padding: 20,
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
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 15,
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