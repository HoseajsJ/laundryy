import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function CheckoutPage() {
  const params = useLocalSearchParams();
  const { serviceName, price, duration } = params;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handlePayment = () => {
    // Validasi form
    if (!formData.name || !formData.phone || !formData.address) {
      Alert.alert('Error', 'Mohon lengkapi data pesanan');
      return;
    }

    // Simulasi payment gateway
    Alert.alert(
      'Konfirmasi Pembayaran',
      `Total: ${price}\nMetode: Transfer Bank\n\nLanjutkan ke pembayaran?`,
      [
        {
          text: 'Batal',
          style: 'cancel',
        },
        {
          text: 'Bayar',
          onPress: () => {
            // Di sini akan diintegrasikan dengan payment gateway
            Alert.alert(
              'Pembayaran Berhasil',
              'Pesanan Anda telah diterima. Tim kami akan menghubungi Anda segera.',
              [
                {
                  text: 'OK',
                  onPress: () => router.push('/(tabs)'),
                },
              ]
            );
          },
        },
      ]
    );
  };

  return (
    <View style={styles.screen}>
      <StatusBar backgroundColor="transparent" translucent barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Kembali</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Checkout</Text>
        </View>

        {/* Order Summary */}
        <View style={styles.content}>
          <View style={styles.orderCard}>
            <Text style={styles.orderTitle}>Ringkasan Pesanan</Text>
            <View style={styles.orderItem}>
              <Text style={styles.serviceName}>{serviceName}</Text>
              <Text style={styles.servicePrice}>{price}</Text>
            </View>
            <View style={styles.orderItem}>
              <Text style={styles.durationText}>Durasi: {duration}</Text>
            </View>
            <View style={styles.totalContainer}>
              <Text style={styles.totalLabel}>Total Pembayaran:</Text>
              <Text style={styles.totalPrice}>{price}</Text>
            </View>
          </View>

          {/* Customer Form */}
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Data Pelanggan</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Nama Lengkap *</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(value) => handleInputChange('name', value)}
                placeholder="Masukkan nama lengkap"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Nomor Telepon *</Text>
              <TextInput
                style={styles.input}
                value={formData.phone}
                onChangeText={(value) => handleInputChange('phone', value)}
                placeholder="Masukkan nomor telepon"
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Alamat *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.address}
                onChangeText={(value) => handleInputChange('address', value)}
                placeholder="Masukkan alamat lengkap"
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Catatan (Opsional)</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.notes}
                onChangeText={(value) => handleInputChange('notes', value)}
                placeholder="Catatan khusus untuk pesanan"
                multiline
                numberOfLines={3}
              />
            </View>
          </View>

          {/* Payment Method */}
          <View style={styles.paymentCard}>
            <Text style={styles.paymentTitle}>Metode Pembayaran</Text>
            <View style={styles.paymentOption}>
              <Text style={styles.paymentMethod}>Transfer Bank</Text>
              <Text style={styles.paymentDesc}>BCA: 1234567890</Text>
              <Text style={styles.paymentDesc}>BNI: 0987654321</Text>
            </View>
          </View>

          {/* Payment Button */}
          <TouchableOpacity style={styles.payButton} onPress={handlePayment}>
            <Text style={styles.payButtonText}>Bayar Sekarang</Text>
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
    paddingTop: 50,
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
  orderCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  orderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  serviceName: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  servicePrice: {
    fontSize: 16,
    color: '#FFD700',
    fontWeight: 'bold',
  },
  durationText: {
    fontSize: 14,
    color: '#666',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  formCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 15,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#000',
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  paymentCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  paymentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },
  paymentOption: {
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  paymentMethod: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 5,
  },
  paymentDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  payButton: {
    backgroundColor: '#FFD700',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  payButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
}); 