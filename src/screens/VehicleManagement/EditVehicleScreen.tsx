import React, { useEffect, useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { VehicleAPI } from '../../components/AXIOS/VehicleAPI';
import { Vehicle } from '../types/Vehicle';

const EditVehicleScreen = ({ route, navigation }: any) => {
  const [vehicleId, setVehicleId] = useState(route.params?.preFilledId || '');
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    if (route.params?.preFilledId) {
      handleSearch();
    }
  }, [route.params?.preFilledId]);

  const handleSearch = async () => {
    if (!vehicleId.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer un ID valide');
      return;
    }

    setLoading(true);
    try {
      const id = parseInt(vehicleId, 10);
      const response = await VehicleAPI.getById(id);
      setVehicle(response.data);
      setEditMode(true);
    } catch (error) {
      Alert.alert('Erreur', 'Véhicule non trouvé');
      setVehicle(null);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!vehicle) return;

    if (!vehicle.marque.trim() || !vehicle.modele.trim() || !vehicle.immatriculation.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    try {
      await VehicleAPI.update(vehicle.id!, vehicle);
      Alert.alert('Succès', 'Modifications enregistrées', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Erreur', 'Échec de la mise à jour');
    }
  };

  return (
    <View style={styles.container}>
      {!editMode ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Entrez l'ID du véhicule"
            keyboardType="numeric"
            value={vehicleId}
            onChangeText={setVehicleId}
          />
          <Button
            title="Rechercher le véhicule"
            onPress={handleSearch}
            disabled={!vehicleId.trim()}
          />
        </>
      ) : (
        vehicle && (
          <View style={styles.formContainer}>
            <TextInput
              style={styles.input}
              placeholder="Marque *"
              value={vehicle.marque}
              onChangeText={text => setVehicle({...vehicle, marque: text})}
            />
            <TextInput
              style={styles.input}
              placeholder="Modèle *"
              value={vehicle.modele}
              onChangeText={text => setVehicle({...vehicle, modele: text})}
            />
            <TextInput
              style={styles.input}
              placeholder="Immatriculation *"
              value={vehicle.immatriculation}
              onChangeText={text => setVehicle({...vehicle, immatriculation: text})}
            />

            <View style={styles.buttonGroup}>
              <Button title="Annuler" color="#999" onPress={() => setEditMode(false)} />
              <Button title="Enregistrer" color="#2196F3" onPress={handleUpdate} />
            </View>
          </View>
        )
      )}

      {loading && <ActivityIndicator size="large" style={styles.loader} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
    backgroundColor: 'white',
  },
  loader: {
    marginVertical: 20,
  },
  formContainer: {
    marginTop: 20,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  }
});

export default EditVehicleScreen;
