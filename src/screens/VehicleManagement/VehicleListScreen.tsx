import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { VehicleAPI } from '../../components/AXIOS/VehicleAPI';
import { Vehicle } from '../types/Vehicle';

const VehicleListScreen = ({ navigation }: any) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    try {
      const response = await VehicleAPI.getAll();
      setVehicles(response.data);
    } catch (error) {
      console.error('Erreur de chargement:', error);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={vehicles}
        keyExtractor={(item) => item.id?.toString() || ''}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.itemContainer}>
            <Text style={styles.vehicleName}>{item.marque} {item.modele}</Text>
            <Text style={styles.vehicleInfo}>Immatriculation : {item.immatriculation}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  itemContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2,
  },
  vehicleName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8
  },
  vehicleInfo: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8
  }
});

export default VehicleListScreen;
