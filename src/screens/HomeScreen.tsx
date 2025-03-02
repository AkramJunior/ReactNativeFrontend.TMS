import React from 'react';
import { View, Text, Pressable, StyleSheet, Image } from 'react-native';

const HomeScreen = ({ navigation }: any) => (
  <View style={styles.container}>
    
    {/* Titre de l'application */}
    <Text style={styles.title}>Mini Transport Management System</Text>

    {/* Logo */}
    <Image 
      source={require('../assets/vehicle-logo.png')} // Assurez-vous d'avoir une image dans 'assets'
      style={styles.logo}
      resizeMode="contain"
    />

    {/* Boutons de navigation */}
    <Pressable style={styles.button} onPress={() => navigation.navigate('DriverManagement')}>
      <Text style={styles.buttonText}>Gérer les conducteurs</Text>
    </Pressable>
    <Pressable style={styles.button} onPress={() => navigation.navigate('VehicleManagement')}>
      <Text style={styles.buttonText}>Gérer les véhicules</Text>
    </Pressable>
    <Pressable style={styles.button} onPress={() => navigation.navigate('TripManagement')}>
      <Text style={styles.buttonText}>Gérer les trajets</Text>
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f4f4f4',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
    textAlign: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  button: {
    width: '80%',
    paddingVertical: 12,
    backgroundColor: '#2196F3',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    marginVertical: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
