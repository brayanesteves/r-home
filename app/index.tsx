import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useTailwind } from 'tailwind-rn';
import { useRouter } from 'expo-router';
import PropertyCard from '../components/PropertyCard';

// Mock owned properties
const ownedProperties = [
  { id: 1, name: 'Casa en Buenos Aires', description: 'Hermosa casa en el centro', catastral: 'Lote 123, Manzana 45', history: 'Comprado en 2020', owner: '0x123...678', liens: 'Ninguno', maintenance: 'Remodelado en 2024' },
  { id: 2, name: 'Apartamento en Mexico DF', description: 'Moderno apartamento', catastral: 'Unidad 101, Edificio A', history: 'Comprado en 2022', owner: '0x123...678', liens: 'Hipoteca pendiente', maintenance: 'Ninguno' },
];

export default function Dashboard() {
  const tailwind = useTailwind();
  const router = useRouter();

  return (
    <View style={tailwind('flex-1 bg-gray-100')}>
      <Text style={tailwind('text-xl font-semibold p-4')}>Mis Propiedades</Text>
      <ScrollView>
        {ownedProperties.map(prop => (
          <PropertyCard key={prop.id} property={prop} onPress={() => router.push(`/property/${prop.id}`)} />
        ))}
      </ScrollView>
      <View style={tailwind('p-4')}>
        <Text style={tailwind('text-blue-600 text-center')} onPress={() => router.push('/search')}>
          Buscar Propiedades Disponibles
        </Text>
      </View>
    </View>
  );
}