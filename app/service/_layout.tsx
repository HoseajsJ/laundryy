import { Stack } from 'expo-router';

export default function ServiceLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="kiloan"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="satuan"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="vip"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="karpet"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="setrika-saja"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ekspres"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
} 