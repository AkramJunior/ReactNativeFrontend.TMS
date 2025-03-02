import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';
import { DriverAPI } from '../../components/AXIOS/DriverAPI';
import { Driver } from '../types/Driver';

const DriverListScreen = ({ navigation }: any) => {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [searchId, setSearchId] = useState('');

  useEffect(() => {
    loadDrivers();
  }, []);

  const loadDrivers = async () => {
    try {
      const response = await DriverAPI.getAll();
      setDrivers(response.data);
    } catch (error) {
      console.error('Erreur de chargement:', error);
    }
  };

  const handleDriverAction = (driver: Driver) => {
    Alert.alert(
      `Options pour ${driver.nom} ${driver.prenom}`,
      'Choisir une action',
      [
        {
          text: 'Modifier',
          onPress: () => navigation.navigate('EditDriver', { 
            preFilledId: driver.id?.toString()})
        },
        {
          text: 'Supprimer',
          onPress: () => confirmDelete(driver.id!),
          style: 'destructive'
        },
        { text: 'Annuler', style: 'cancel' }
      ]
    );
  };

  const confirmDelete = (id: number) => {
    Alert.alert(
      'Confirmer la suppression',
      'Êtes-vous sûr de vouloir supprimer ce conducteur ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => deleteDriver(id)
        }
      ]
    );
  };

  const deleteDriver = async (id: number) => {
    try {
      await DriverAPI.delete(id);
      loadDrivers(); // Recharger la liste après suppression
      Alert.alert('Succès', 'Conducteur supprimé avec succès');
    } catch (error) {
      Alert.alert('Erreur', 'Échec de la suppression');
      console.error(error);
    }
  };

  const filteredDrivers = searchId 
    ? drivers.filter(driver => driver.id?.toString() === searchId)
    : drivers;

  const renderDriverItem = ({ item }: { item: Driver }) => (
    <TouchableOpacity 
      style={styles.itemContainer}
      onPress={() => handleDriverAction(item)}
    >
      <Text style={styles.driverName}>
        {item.nom} {item.prenom}
      </Text>
      <Text style={styles.driverInfo}>N° Permis : {item.permis}</Text>
      {item.telephone && <Text style={styles.driverInfo}>Téléphone : {item.telephone}</Text>}
      {/*<Text style={styles.driverInfo}>Disponibilité : {item.disponible}</Text>*/}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Rechercher par ID"
        keyboardType="numeric"
        value={searchId}
        onChangeText={setSearchId}
      />
      
      <FlatList
        data={filteredDrivers}
        keyExtractor={(item) => item.id?.toString() || ''}
        renderItem={renderDriverItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {searchId ? 'Aucun conducteur trouvé' : 'Aucun conducteur enregistré'}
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
  driverName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8
  },
  driverInfo: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#666'
  }
});

export default DriverListScreen;