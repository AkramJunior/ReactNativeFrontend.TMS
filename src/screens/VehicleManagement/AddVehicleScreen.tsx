import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { VehicleAPI } from '../../components/AXIOS/VehicleAPI';
import { Vehicle } from '../types/Vehicle';

const AddVehicleScreen = ({ navigation }: any) => {
  const [vehicle, setVehicle] = useState<Vehicle>({
    marque: '',
    modele: '',
    immatriculation: '',
    disponible: true
  });

  const handleSubmit = async () => {
    if (!vehicle.marque.trim() || !vehicle.modele.trim() || !vehicle.immatriculation.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    try {
      await VehicleAPI.create(vehicle);
      Alert.alert('Succès', 'Véhicule ajouté avec succès');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Erreur', 'Échec de l\'ajout du véhicule');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Marque *"
        value={vehicle.marque}
        onChangeText={text => setVehicle({ ...vehicle, marque: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Modèle *"
        value={vehicle.modele}
        onChangeText={text => setVehicle({ ...vehicle, modele: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Immatriculation *"
        value={vehicle.immatriculation}
        onChangeText={text => setVehicle({ ...vehicle, immatriculation: text })}
      />
      <Button title="Ajouter" onPress={handleSubmit} />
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

export default AddVehicleScreen;
