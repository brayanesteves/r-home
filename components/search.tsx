import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useTailwind } from 'tailwind-rn';
import { useRouter } from 'expo-router';
import PropertyCard from './PropertyCard';

// Mock available properties
const availableProperties = [
  { id: 3, name: 'Terreno en Santiago', description: 'Amplio terreno rural', catastral: 'Parcela 56', history: 'En venta desde 2023', owner: '0xabc...def', liens: 'Ninguno', maintenance: 'Ninguno' },
  { id: 4, name: 'Oficina en Bogota', description: 'Espacio comercial', catastral: 'Piso 5, Oficina 501', history: 'Comprado en 2018, en venta', owner: '0xghi...jkl', liens: 'Ninguno', maintenance: 'Actualizado en 2025' },
];

export default function Search() {
  const tailwind = useTailwind();
  const router = useRouter();

  return (
    <View style={tailwind('flex-1 bg-gray-100')}>
      <Text style={tailwind('text-xl font-semibold p-4')}>Propiedades Disponibles</Text>
      <ScrollView>
        {availableProperties.map(prop => (
          <PropertyCard key={prop.id} property={prop} onPress={() => router.push(`/property/${prop.id}`)} />
        ))}
      </ScrollView>
    </View>
  );
}