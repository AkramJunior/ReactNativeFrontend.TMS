import React from 'react';
import { View, Button, StyleSheet } from 'react-native';

const DriverMenuScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Button
        title="Ajouter un Conducteur"
        onPress={() => navigation.navigate('AddDriver')}
        color="#2196F3"
      />
      
      <Button
        title="Modifier un Conducteur"
        onPress={() => navigation.navigate('EditDriver', { driverId: null })}
        color="#2196F3"
      />
      
      <Button
        title="Supprimer un Conducteur"
        onPress={() => navigation.navigate('DeleteDriver', { driverId: null })}
        color="#2196F3"
      />
      
      <Button
        title="Liste des Conducteurs"
        onPress={() => navigation.navigate('DriverList')}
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

export default DriverMenuScreen;