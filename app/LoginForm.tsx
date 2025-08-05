import React, { useState } from 'react';
import { Button, Image, StyleSheet, Text, TextInput, View } from 'react-native';

interface LoginFormProps {
  onLogin?: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (username && password) {
      console.log('Login berhasil');
      onLogin?.(); // Panggil callback onLogin jika tersedia
    } else {
      console.log('Harap isi username dan password');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        <Image source={require('../assets/images/logo-laundry.png')} style={styles.logo} />
        <Text style={styles.title}>Selamat Datang</Text>
        <Text style={styles.subtitle}>Silakan masuk ke akun Anda</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Username</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan Username"
            placeholderTextColor="#666"
            value={username}
            onChangeText={setUsername}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan Password"
            placeholderTextColor="#666"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button title="Masuk" onPress={handleLogin} color="#FFD700" />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#000000', // Hitam
  },
  formContainer: {
    width: '100%',
    maxWidth: 350,
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#111111', // Abu-abu sangat gelap
    borderRadius: 15,
    shadowColor: '#FFD700',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 25,
    borderRadius: 50,
  },
  title: {
    fontSize: 28,
    marginBottom: 8,
    fontWeight: 'bold',
    color: '#FFFFFF', // Putih
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    color: '#CCCCCC', // Abu-abu terang
    textAlign: 'center',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF', // Putih
    marginBottom: 8,
  },
  input: {
    width: '100%',
    padding: 15,
    borderWidth: 2,
    borderColor: '#666666', // Abu-abu
    borderRadius: 10,
    fontSize: 16,
    backgroundColor: '#FFFFFF', // Putih
    color: '#000000', // Hitam
  },
  buttonContainer: {
    width: '100%',
    marginTop: 10,
  },
});

export default LoginForm;

