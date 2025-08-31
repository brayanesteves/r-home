import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTailwind } from 'tailwind-rn';

interface Property {
  id: number;
  name: string;
  description: string;
}

interface PropertyCardProps {
  property: Property;
  onPress: () => void;
}

export default function PropertyCard({ property, onPress }: PropertyCardProps) {
  const tailwind = useTailwind();

  return (
    <TouchableOpacity style={tailwind('bg-white p-4 mb-4 rounded-lg shadow')} onPress={onPress}>
      <Text style={tailwind('text-lg font-bold')}>{property.name}</Text>
      <Text style={tailwind('text-gray-600 mt-1')}>{property.description}</Text>
    </TouchableOpacity>
  );
}