import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const SplashScreen = () => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Simulasi durasi splash screen
    setTimeout(() => {
      setIsReady(true); // Beralih ke navigasi utama setelah 3 detik
    }, 3000); // Splash screen tampil selama 3 detik
  }, []);

  if (!isReady) {
    return (
      <View style={styles.splashContainer}>
        <Image source={require('../assets/images/logo-laundry.png')} style={styles.splashImage} />
        <Text style={styles.splashText}>Laundry App</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>Welcome to Laundry App!</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000', // Hitam
  },
  splashImage: {
    width: 200,  // Ukuran gambar logo
    height: 200, // Ukuran gambar logo
    marginBottom: 20,
    borderRadius: 100,
  },
  splashText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFD700', // Kuning
    textAlign: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000', // Hitam
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF', // Putih
    textAlign: 'center',
  },
});

export default SplashScreen;
