import React from 'react';
import { View, Button, StyleSheet } from 'react-native';

const VehicleMenuScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Button
        title="Ajouter un Véhicule"
        onPress={() => navigation.navigate('AddVehicle')}
        color="#2196F3"
      />
      
      <Button
        title="Modifier un Véhicule"
        onPress={() => navigation.navigate('EditVehicle', { vehicleId: null })}
        color="#2196F3"
      />
      
      <Button
        title="Supprimer un Véhicule"
        onPress={() => navigation.navigate('DeleteVehicle', { vehicleId: null })}
        color="#2196F3"
      />
      
      <Button
        title="Liste des Véhicules"
        onPress={() => navigation.navigate('VehicleList')}
        color="#2196F3"
      />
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

export default VehicleMenuScreen;
