import { router } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const handleServicePress = (serviceName: string) => {
    const servicePath = serviceName.toLowerCase().replace(' ', '-');
    (router as any).push(`/service/${servicePath}`);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={require('../../assets/images/logo-laundry.png')} style={styles.logo} />
        <Text style={styles.greeting}>Selamat Datang, Panji Firmnsyah</Text>
      </View>

      {/* Layanan Kami */}
      <View style={styles.servicesContainer}>
        <Text style={styles.servicesTitle}>Layanan Kami</Text>
        <View style={styles.services}>
          <TouchableOpacity style={styles.service} onPress={() => handleServicePress('Kiloan')}>
            <Image source={require('../../assets/images/kiloan.png')} style={styles.serviceIcon} />
            <Text style={styles.serviceText}>Kiloan</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.service} onPress={() => handleServicePress('Satuan')}>
            <Image source={require('../../assets/images/satuan.png')} style={styles.serviceIcon} />
            <Text style={styles.serviceText}>Satuan</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.service} onPress={() => handleServicePress('VIP')}>
            <Image source={require('../../assets/images/VIP.png')} style={styles.serviceIcon} />
            <Text style={styles.serviceText}>VIP</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.service} onPress={() => handleServicePress('Karpet')}>
            <Image source={require('../../assets/images/logo-laundry.png')} style={styles.serviceIcon} />
            <Text style={styles.serviceText}>Karpet</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.service} onPress={() => handleServicePress('Setrika Saja')}>
            <Image source={require('../../assets/images/setrika.png')} style={styles.serviceIcon} />
            <Text style={styles.serviceText}>Setrika Saja</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.service} onPress={() => handleServicePress('Ekspres')}>
            <Image source={require('../../assets/images/logo-laundry.png')} style={styles.serviceIcon} />
            <Text style={styles.serviceText}>Ekspres</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Pesanan Aktif */}
      <View style={styles.ordersContainer}>
        <Text style={styles.ordersTitle}>Pesanan Aktif</Text>
        <View style={styles.order}>
          <Text style={styles.orderNumber}>Pesanan No. 0002142</Text>
          <Text style={[styles.orderStatus, styles.statusCompleted]}>Sudah selesai</Text>
        </View>
        <View style={styles.order}>
          <Text style={styles.orderNumber}>Pesanan No. 0002143</Text>
          <Text style={[styles.orderStatus, styles.statusWashing]}>Masih dicuci</Text>
        </View>
        <View style={styles.order}>
          <Text style={styles.orderNumber}>Pesanan No. 0002144</Text>
          <Text style={[styles.orderStatus, styles.statusReady]}>Siap diantar</Text>
        </View>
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
    alignItems: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },
  greeting: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  servicesContainer: {
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  servicesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#000',
  },
  services: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  service: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: '48%',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  serviceIcon: {
    width: 40,
    height: 40,
    marginBottom: 8,
  },
  serviceText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  ordersContainer: {
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  ordersTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#000',
  },
  order: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 5,
  },
  orderStatus: {
    fontSize: 14,
    fontWeight: '500',
  },
  statusCompleted: {
    color: '#4CAF50',
  },
  statusWashing: {
    color: '#FF9800',
  },
  statusReady: {
    color: '#FFD700',
  },
});
