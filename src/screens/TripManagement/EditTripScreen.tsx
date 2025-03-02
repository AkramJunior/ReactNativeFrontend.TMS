import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { Picker } from '@react-native-picker/picker';

import { TripAPI } from '../../components/AXIOS/TripAPI';
import { DriverAPI } from '../../components/AXIOS/DriverAPI';
import { VehicleAPI } from '../../components/AXIOS/VehicleAPI';

import { Trip } from '../types/Trip';
import { Driver } from '../types/Driver';
import { Vehicle } from '../types/Vehicle';

const EditTripScreen = ({ route, navigation }: any) => {
  const [tripId, setTripId] = useState(route.params?.preFilledId || '');
  const [trip, setTrip] = useState<Trip | null>(null);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    if (route.params?.preFilledId) {
      handleSearch();
    }
  }, [route.params?.preFilledId]);

  const handleSearch = async () => {
    if (!tripId.trim() || isNaN(parseInt(tripId, 10))) {
      Alert.alert('Erreur', 'Veuillez entrer un ID valide');
      return;
    }

    setLoading(true);
    try {
      const id = parseInt(tripId, 10);
      const response = await TripAPI.getById(id);
      setTrip(response.data);
      setEditMode(true);

      const driverResponse = await DriverAPI.getAll();
      setDrivers(driverResponse.data);

      const vehicleResponse = await VehicleAPI.getAll();
      setVehicles(vehicleResponse.data);
    } catch (error) {
      Alert.alert('Erreur', 'Trajet non trouvé');
      setTrip(null);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!trip) return;

    if (!trip.pointDepart || !trip.pointArrivee || !trip.dateDepart || !trip.dateArrivee) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    try {
      // Création d'un nouvel objet avec uniquement les champs attendus par le backend
      const updatedTripData = {
        id: trip.id,
        pointDepart: trip.pointDepart,
        pointArrivee: trip.pointArrivee,
        dateDepart: trip.dateDepart,
        dateArrivee: trip.dateArrivee,
        conducteurId: trip.conducteurId, // Seul l'ID du conducteur est envoyé
        vehiculeId: trip.vehiculeId // Seul l'ID du véhicule est envoyé
      };

      console.log("Données envoyées au backend :", updatedTripData);

      // Envoi de la requête de mise à jour
      await TripAPI.update(trip.id!, updatedTripData);
      Alert.alert('Succès', 'Trajet modifié avec succès');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Erreur', 'Échec de la mise à jour');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      {!editMode ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Entrez l'ID du trajet"
            keyboardType="numeric"
            value={tripId}
            onChangeText={setTripId}
          />
          <Button title="Rechercher le trajet" onPress={handleSearch} disabled={!tripId.trim()} />
        </>
      ) : (
        trip && (
          <View style={styles.formContainer}>
            <TextInput
              style={styles.input}
              placeholder="Point de départ"
              value={trip.pointDepart}
              onChangeText={(text) => setTrip({ ...trip, pointDepart: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Point d'arrivée"
              value={trip.pointArrivee}
              onChangeText={(text) => setTrip({ ...trip, pointArrivee: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Date de départ"
              value={trip.dateDepart}
              onChangeText={(text) => setTrip({ ...trip, dateDepart: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Date d'arrivée"
              value={trip.dateArrivee}
              onChangeText={(text) => setTrip({ ...trip, dateArrivee: text })}
            />

            {/* Sélection du conducteur */}
            <Text style={styles.label}>Conducteur :</Text>
            <Picker
              selectedValue={trip.conducteurId}
              onValueChange={(itemValue: number) => setTrip({ ...trip, conducteurId: itemValue })}
              style={styles.picker}
            >
              <Picker.Item label="Sélectionnez un conducteur" value={0} />
              {drivers.map((driver) => (
                <Picker.Item key={driver.id} label={`${driver.nom} ${driver.prenom}`} value={driver.id} />
              ))}
            </Picker>

            {/* Sélection du véhicule */}
            <Text style={styles.label}>Véhicule :</Text>
            <Picker
              selectedValue={trip.vehiculeId}
              onValueChange={(itemValue: number) => setTrip({ ...trip, vehiculeId: itemValue })}
              style={styles.picker}
            >
              <Picker.Item label="Sélectionnez un véhicule" value={0} />
              {vehicles.map((vehicle) => (
                <Picker.Item key={vehicle.id} label={`${vehicle.marque} ${vehicle.modele}`} value={vehicle.id} />
              ))}
            </Picker>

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
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  picker: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 16,
    backgroundColor: 'white',
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  loader: {
    marginVertical: 20,
  },
});

export default EditTripScreen;
