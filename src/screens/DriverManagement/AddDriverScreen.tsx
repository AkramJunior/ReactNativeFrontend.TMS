import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { DriverAPI } from '../../components/AXIOS/DriverAPI';
import { Driver } from '../types/Driver';

const AddDriverScreen = ({ navigation }: any) => {
  const [driver, setDriver] = useState<Driver>({
    nom: '',
    prenom: '',
    permis: '',
    telephone: '',
    disponible:true
  });

  const handleSubmit = async () => {
    // Vérifier que les champs obligatoires sont remplis
    if (!driver.nom.trim() || !driver.prenom.trim() || !driver.permis.trim()|| !driver.telephone.trim()) {
        Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
        return;
    }

    try {
      // Envoyer les données formatées correctement
    const response = await DriverAPI.create({
        nom: driver.nom.trim(),
        prenom: driver.prenom.trim(),
        permis: driver.permis.trim(),
        telephone: driver.telephone.trim(),
        disponible:driver.disponible
      });
      console.log('Données envoyées:', {
        nom: driver.nom.trim(),
        prenom: driver.prenom.trim(),
        permis: driver.permis.trim(),
        telephone: driver.telephone.trim(),
        disponible:driver.disponible
      });
      console.log('Réponse API:', response.data);
  
      Alert.alert('Succès', 'Conducteur ajouté avec succès');
      navigation.goBack();

    } catch (error) {
      Alert.alert('Erreur', 'Échec de l\'ajout du conducteur');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Prénom *"
        value={driver.nom}
        onChangeText={text => setDriver({...driver, nom: text})}
      />
      <TextInput
        style={styles.input}
        placeholder="Nom *"
        value={driver.prenom}
        onChangeText={text => setDriver({...driver, prenom: text})}
      />
      <TextInput
        style={styles.input}
        placeholder="Numéro de permis *"
        value={driver.permis}
        onChangeText={text => setDriver({...driver, permis: text})}
      />
      <TextInput
        style={styles.input}
        placeholder="Téléphone *"
        keyboardType="phone-pad"
        value={driver.telephone}
        onChangeText={text => setDriver({...driver, telephone: text})}
      />
      <Button title="Ajouter" onPress={handleSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
});

export default AddDriverScreen;