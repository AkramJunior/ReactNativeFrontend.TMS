import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';
import { TripAPI } from '../../components/AXIOS/TripAPI';
import { Trip } from '../types/Trip';

const TripListScreen = ({ navigation }: any) => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [searchId, setSearchId] = useState('');

  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    try {
      const response = await TripAPI.getAll();
      setTrips(response.data);
    } catch (error) {
      console.error('Erreur de chargement:', error);
    }
  };

  const handleTripAction = (trip: Trip) => {
    Alert.alert(
      `Options pour le trajet ${trip.pointDepart} ➝ ${trip.pointArrivee}`,
      'Choisir une action',
      [
        {
          text: 'Modifier',
          onPress: () => navigation.navigate('EditTrip', { preFilledId: trip.id?.toString() })
        },
        {
          text: 'Supprimer',
          onPress: () => confirmDelete(trip.id!),
          style: 'destructive'
        },
        { text: 'Annuler', style: 'cancel' }
      ]
    );
  };

  const confirmDelete = (id: number) => {
    Alert.alert(
      'Confirmer la suppression',
      'Êtes-vous sûr de vouloir supprimer ce trajet ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => deleteTrip(id)
        }
      ]
    );
  };

  const deleteTrip = async (id: number) => {
    try {
      await TripAPI.delete(id);
      loadTrips(); // Recharger la liste après suppression
      Alert.alert('Succès', 'Trajet supprimé avec succès');
    } catch (error) {
      Alert.alert('Erreur', 'Échec de la suppression');
      console.error(error);
    }
  };

  const filteredTrips = searchId 
    ? trips.filter(trip => trip.id?.toString() === searchId)
    : trips;

  const renderTripItem = ({ item }: { item: Trip }) => (
    <TouchableOpacity 
      style={styles.itemContainer}
      onPress={() => handleTripAction(item)}
    >
      <Text style={styles.tripTitle}>
        {item.pointDepart} ➝ {item.pointArrivee}
      </Text>
      <Text style={styles.tripInfo}>Départ : {item.dateDepart}</Text>
      <Text style={styles.tripInfo}>Arrivée : {item.dateArrivee}</Text>
      <Text style={styles.tripInfo}>Conducteur : {item.conducteur?.nom} {item.conducteur?.prenom}</Text>
      <Text style={styles.tripInfo}>Véhicule : {item.vehicule?.marque} {item.vehicule?.modele}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Rechercher un trajet par ID"
        keyboardType="numeric"
        value={searchId}
        onChangeText={setSearchId}
      />
      
      <FlatList
        data={filteredTrips}
        keyExtractor={(item) => item.id?.toString() || ''}
        renderItem={renderTripItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {searchId ? 'Aucun trajet trouvé' : 'Aucun trajet enregistré'}
          </Text>
        }
      />
    </View>
  );
};

// Mise à jour des styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  searchInput: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16
  },
  itemContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2,
  },
  tripTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8
  },
  tripInfo: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#666'
  }
});

export default TripListScreen;
