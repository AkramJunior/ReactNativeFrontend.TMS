import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { DriverAPI } from '../../components/AXIOS/DriverAPI';
import { Driver } from '../types/Driver';

const EditDriverScreen = ({ route,navigation }: any) => {
  const [driverId, setDriverId] = useState(route.params?.preFilledId || ''); // Récupération de l'ID pré-rempli
  const [driver, setDriver] = useState<Driver | null>(null);
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  useEffect(() => {
    // Déclencher la recherche automatique si un ID est fourni
    if (route.params?.preFilledId) {
      handleSearch();
    }
  }, [route.params?.preFilledId]);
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
      setEditMode(true);
    } catch (error) {
      Alert.alert('Erreur', 'Conducteur non trouvé');
      setDriver(null);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!driver) return;

    if (!driver.nom.trim() || !driver.prenom.trim() || !driver.permis.trim() || !driver.telephone.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    try {
      await DriverAPI.update(driver.id!, driver);
      Alert.alert('Succès', 'Modifications enregistrées', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Erreur', 'Échec de la mise à jour');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      {!editMode ? (
        <>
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
        </>
      ) : (
        driver && (
          <View style={styles.formContainer}>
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
              placeholder="Téléphone"
              keyboardType="phone-pad"
              value={driver.telephone}
              onChangeText={text => setDriver({...driver, telephone: text})}
            />
            
            <View style={styles.buttonGroup}>
              <Button
                title="Annuler"
                color="#999"
                onPress={() => setEditMode(false)}
              />
              <Button
                title="Enregistrer"
                color="#2196F3"
                onPress={handleUpdate}
              />
            </View>
          </View>
        )
      )}

      {loading && <ActivityIndicator size="large" style={styles.loader} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
    backgroundColor: 'white',
  },
  loader: {
    marginVertical: 20,
  },
  formContainer: {
    marginTop: 20,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  driverInfo: {
    fontSize: 16,
    marginBottom: 8,
    color: '#666',
  },
});

export default EditDriverScreen;