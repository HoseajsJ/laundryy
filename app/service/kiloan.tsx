import { router } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function KiloanService() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Kembali</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Layanan Kiloan</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.serviceCard}>
          <Image source={require('../../assets/images/kiloan.png')} style={styles.serviceLogo} />
          <Text style={styles.serviceTitle}>Cuci Kiloan</Text>
          <Text style={styles.description}>
            Layanan cuci berdasarkan berat pakaian dalam satuan kilogram. 
            Cocok untuk pakaian sehari-hari dalam jumlah banyak.
          </Text>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>Rp 8.000/kg</Text>
            <Text style={styles.duration}>Minimal 3 kg</Text>
          </View>
        </View>

        <View style={styles.featuresContainer}>
          <Text style={styles.featuresTitle}>Fitur Layanan:</Text>
          <View style={styles.feature}>
            <Text style={styles.featureText}>• Cuci bersih dengan detergen berkualitas</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureText}>• Setrika rapi</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureText}>• Pengeringan optimal</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureText}>• Selesai dalam 2-3 hari</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.orderButton}
          onPress={() => router.push({
            pathname: '/checkout',
            params: {
              serviceName: 'Cuci Kiloan',
              price: 'Rp 8.000/kg',
              duration: '2-3 hari'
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