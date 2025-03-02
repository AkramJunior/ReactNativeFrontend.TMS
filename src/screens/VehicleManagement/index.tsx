import { createStackNavigator } from '@react-navigation/stack';
import VehicleMenuScreen from './VehicleMenuScreen';
import VehicleListScreen from './VehicleListScreen';
import AddVehicleScreen from './AddVehicleScreen';
import EditVehicleScreen from './EditVehicleScreen';
import DeleteVehicleScreen from './DeleteVehicleScreen';

const Stack = createStackNavigator();

const VehicleManagementStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="VehicleMenu" 
      component={VehicleMenuScreen} 
      options={{ title: 'Gestion des Véhicules' }}
    />
    <Stack.Screen 
      name="VehicleList" 
      component={VehicleListScreen} 
      options={{ title: 'Liste des Véhicules' }}
    />
    <Stack.Screen 
      name="AddVehicle" 
      component={AddVehicleScreen} 
      options={{ title: 'Ajouter un Véhicule' }}
    />
    <Stack.Screen 
      name="EditVehicle" 
      component={EditVehicleScreen} 
      options={{ title: 'Modifier un Véhicule' }}
    />
    <Stack.Screen 
      name="DeleteVehicle" 
      component={DeleteVehicleScreen} 
      options={{ title: 'Supprimer un Véhicule' }}
    />
  </Stack.Navigator>
);

export default VehicleManagementStack;