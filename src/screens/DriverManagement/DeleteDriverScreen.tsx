import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { DriverAPI } from '../../components/AXIOS/DriverAPI';
import { Driver } from '../types/Driver';

const DeleteDriverScreen = ({ navigation }: any) => {
  const [driverId, setDriverId] = useState('');
  const [driver, setDriver] = useState<Driver | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!driverId.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer un ID valide');
      return;
    }

    setLoading(true);
    try {
      const id = parseInt(driverId, 10);
      const response = await DriverAPI.getById(id);
      setDriver(response.data);
    } catch (error) {
      if (error.response?.status === 404) {
        Alert.alert('Erreur', 'Aucun conducteur trouvé avec cet ID');
      } else {
        Alert.alert('Erreur', 'Impossible de charger les données');
      }
      setDriver(null);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!driver) return;

    Alert.alert(
      'Confirmation',
      `Êtes-vous sûr de vouloir supprimer ${driver.nom} ${driver.prenom} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          onPress: async () => {
            try {
              await DriverAPI.delete(driver.id!);
              Alert.alert('Succès', 'Conducteur supprimé avec succès');
              navigation.goBack();
            } catch (error) {
              Alert.alert('Erreur', 'Échec de la suppression');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Entrez l'ID du conducteur"
        keyboardType="numeric"
        value={driverId}
        onChangeText={setDriverId}
      />

      <Button
        title="Rechercher le conducteur"
        onPress={handleSearch}
        disabled={!driverId.trim()}
      />

      {loading && <ActivityIndicator size="large" style={styles.loader} />}

      {driver && (
        <View style={styles.driverContainer}>
          <Text style={styles.driverName}>
            {driver.nom} {driver.prenom}
          </Text>
          <Text style={styles.driverInfo}>Permis : {driver.permis}</Text>
          <Text style={styles.driverInfo}>Téléphone : {driver.telephone}</Text>
          
          <Button
            title="Confirmer la suppression"
            color="#ff4444"
            onPress={handleDelete}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  loader: {
    marginVertical: 20,
  },
  driverContainer: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
  },
  driverName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  driverInfo: {
    fontSize: 16,
    marginBottom: 8,
    color: '#666',
  },
});

export default DeleteDriverScreen;