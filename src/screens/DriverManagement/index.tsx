import { createStackNavigator } from '@react-navigation/stack';
import DriverMenuScreen from './DriverMenuScreen';
import DriverListScreen from './DriverListScreen';
import AddDriverScreen from './AddDriverScreen';
import EditDriverScreen from './EditDriverScreen';
import DeleteDriverScreen from './DeleteDriverScreen';

const Stack = createStackNavigator();

const DriverManagementStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="DriverMenu" 
      component={DriverMenuScreen} 
      options={{ title: 'Gestion des Conducteurs' }}
    />
    <Stack.Screen 
      name="DriverList" 
      component={DriverListScreen} 
      options={{ title: 'Liste des Conducteurs' }}
    />
    <Stack.Screen 
      name="AddDriver" 
      component={AddDriverScreen} 
      options={{ title: 'Ajouter un Conducteur' }}
    />
    <Stack.Screen 
      name="EditDriver" 
      component={EditDriverScreen} 
      options={{ title: 'Modifier un Conducteur' }}
    />
    <Stack.Screen 
      name="DeleteDriver" 
      component={DeleteDriverScreen} 
      options={{ title: 'Supprimer un Conducteur' }}
    />
  </Stack.Navigator>
);

export default DriverManagementStack;