import React from 'react';
import { View, Button, StyleSheet } from 'react-native';

const TripMenuScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Button title="Ajouter un Trajet" onPress={() => navigation.navigate('AddTrip')} color="#2196F3" />
      <Button title="Modifier un Trajet" onPress={() => navigation.navigate('EditTrip', { tripId: null })} color="#2196F3" />
      <Button title="Supprimer un Trajet" onPress={() => navigation.navigate('DeleteTrip', { tripId: null })} color="#2196F3" />
      <Button title="Liste des Trajets" onPress={() => navigation.navigate('TripList')} color="#2196F3" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    gap: 15
  }
});

export default TripMenuScreen;
