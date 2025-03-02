import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { VehicleAPI } from '../../components/AXIOS/VehicleAPI';

const DeleteVehicleScreen = ({ navigation }: any) => {
  const [vehicleId, setVehicleId] = useState('');

  const handleDelete = async () => {
    if (!vehicleId.trim()) return;

    try {
      await VehicleAPI.delete(parseInt(vehicleId, 10));
      Alert.alert('Succès', 'Véhicule supprimé avec succès');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Erreur', 'Échec de la suppression');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="ID du véhicule"
        keyboardType="numeric"
        value={vehicleId}
        onChangeText={setVehicleId}
      />
      <Button title="Supprimer" onPress={handleDelete} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
});

export default DeleteVehicleScreen;
