import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { TripAPI } from '../../components/AXIOS/TripAPI';

const DeleteTripScreen = ({ navigation }: any) => {
  const [tripId, setTripId] = useState('');

  const handleDelete = async () => {
    if (!tripId.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer un ID');
      return;
    }

    Alert.alert(
      'Confirmation',
      'Êtes-vous sûr de vouloir supprimer ce trajet ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          onPress: async () => {
            try {
              await TripAPI.delete(parseInt(tripId, 10));
              Alert.alert('Succès', 'Trajet supprimé');
              navigation.goBack();
            } catch (error) {
              Alert.alert('Erreur', 'Échec de la suppression');
            }
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="ID du trajet" keyboardType="numeric" value={tripId} onChangeText={setTripId} />
      <Button title="Supprimer" color="#2196F3" onPress={handleDelete} />
    </View>
  );
};

const styles = StyleSheet.create({ container: { padding: 20 }, input: { borderWidth: 1, marginBottom: 10, padding: 10 } });
export default DeleteTripScreen;
