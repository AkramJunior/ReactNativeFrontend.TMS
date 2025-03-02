import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker'; 

import { TripAPI } from '../../components/AXIOS/TripAPI';
import { DriverAPI } from '../../components/AXIOS/DriverAPI';
import { VehicleAPI } from '../../components/AXIOS/VehicleAPI';

import { Trip } from '../types/Trip';
import { Driver } from '../types/Driver';
import { Vehicle } from '../types/Vehicle';

const AddTripScreen = ({ navigation }: any) => {
  const [trip, setTrip] = useState<Trip>({
    pointDepart: '',
    pointArrivee: '',
    dateDepart: '',
    dateArrivee: '',
    conducteurId: 0,
    vehiculeId: 0,
  });

  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const driverResponse = await DriverAPI.getAll();
        setDrivers(driverResponse.data);

        const vehicleResponse = await VehicleAPI.getAll();
        setVehicles(vehicleResponse.data);
      } catch (error) {
        console.error('Erreur de chargement:', error);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async () => {
    if (!trip.pointDepart || !trip.pointArrivee || !trip.dateDepart || !trip.dateArrivee || !trip.conducteurId || !trip.vehiculeId) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }
    console.log("Données envoyées au backend :", trip);
    try {
      await TripAPI.create(trip);
      Alert.alert('Succès', 'Trajet ajouté avec succès');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Erreur', "Échec de l'ajout du trajet");
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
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

      <Button title="Ajouter" onPress={handleSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
    borderColor: '#ccc',
  },
  picker: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 10,
  },
});

export default AddTripScreen;