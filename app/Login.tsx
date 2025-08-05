import { useRouter } from 'expo-router';
import React from 'react';
import LoginForm from './LoginForm';

export default function Login() {
  const router = useRouter();

  const handleLogin = () => {
    // Navigasi ke tabs setelah login berhasil
    router.replace('/(tabs)');
  };

  return <LoginForm onLogin={handleLogin} />;
} 