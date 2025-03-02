import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import DriverManagementStack from '../screens/DriverManagement';
import VehicleManagementStack from '../screens/VehicleManagement';
import TripManagementStack from '../screens/TripManagement'; // Import du module de gestion des trajets

const Stack = createStackNavigator();

const AppNavigator = () => (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: 'Accueil' }}
      />
      <Stack.Screen 
        name="DriverManagement" 
        component={DriverManagementStack} 
        options={{ headerShown: false }} // Cache l'en-tête parent
      />
      <Stack.Screen 
        name="VehicleManagement"
        component={VehicleManagementStack} 
        options={{ headerShown: false }} // Cache l'en-tête parent
      />
      <Stack.Screen 
        name="TripManagement" 
        component={TripManagementStack} 
        options={{ headerShown: false }} // Ajout de la gestion des trajets
      />
    </Stack.Navigator>
);

export default AppNavigator;
