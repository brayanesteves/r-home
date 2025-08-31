import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useTailwind } from 'tailwind-rn';
import { useLocalSearchParams } from 'expo-router';

// Mock wallet address (same as in App.tsx)
const MOCK_WALLET = '0x1234567890abcdef1234567890abcdef12345678';

// Mock all properties
const allProperties = [
  { id: 1, name: 'Casa en Buenos Aires', description: 'Hermosa casa en el centro', catastral: 'Lote 123, Manzana 45', history: 'Comprado en 2020', owner: MOCK_WALLET, liens: 'Ninguno', maintenance: 'Remodelado en 2024' },
  { id: 2, name: 'Apartamento en Mexico DF', description: 'Moderno apartamento', catastral: 'Unidad 101, Edificio A', history: 'Comprado en 2022', owner: MOCK_WALLET, liens: 'Hipoteca pendiente', maintenance: 'Ninguno' },
  { id: 3, name: 'Terreno en Santiago', description: 'Amplio terreno rural', catastral: 'Parcela 56', history: 'En venta desde 2023', owner: '0xabc...def', liens: 'Ninguno', maintenance: 'Ninguno' },
  { id: 4, name: 'Oficina en Bogota', description: 'Espacio comercial', catastral: 'Piso 5, Oficina 501', history: 'Comprado en 2018, en venta', owner: '0xghi...jkl', liens: 'Ninguno', maintenance: 'Actualizado en 2025' },
];

export default function PropertyDetail() {
  const { id } = useLocalSearchParams();
  const tailwind = useTailwind();
  const property = allProperties.find(p => p.id === parseInt(id as string));

  if (!property) {
    return <Text style={tailwind('text-center text-lg p-4')}>Propiedad no encontrada</Text>;
  }

  const handleBuy = () => {
    // Mock buy action (replace with contract interaction for production)
    console.log('Comprando propiedad:', property.id);
    alert('Compra simulada exitosa!');
  };

  return (
    <ScrollView style={tailwind('flex-1 bg-gray-100 p-4')}>
      <Text style={tailwind('text-2xl font-bold mb-4')}>{property.name}</Text>
      <Text style={tailwind('text-lg mb-2')}>Descripción: {property.description}</Text>
      <Text style={tailwind('text-lg mb-2')}>Información Catastral: {property.catastral}</Text>
      <Text style={tailwind('text-lg mb-2')}>Registros de Compras: {property.history}</Text>
      <Text style={tailwind('text-lg mb-2')}>Dueño Actual: {property.owner}</Text>
      <Text style={tailwind('text-lg mb-2')}>Gravámenes: {property.liens}</Text>
      <Text style={tailwind('text-lg mb-2')}>Historial de Mantenimiento: {property.maintenance}</Text>
      {property.owner !== MOCK_WALLET && (
        <TouchableOpacity style={tailwind('bg-blue-600 p-4 rounded mt-4')} onPress={handleBuy}>
          <Text style={tailwind('text-white text-center font-bold')}>Comprar Propiedad</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}