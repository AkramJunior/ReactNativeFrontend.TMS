import { createStackNavigator } from '@react-navigation/stack';
import TripMenuScreen from './TripMenuScreen';
import TripListScreen from './TripListScreen';
import AddTripScreen from './AddTripScreen';
import EditTripScreen from './EditTripScreen';
import DeleteTripScreen from './DeleteTripScreen';

const Stack = createStackNavigator();

const TripManagementStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="TripMenu" component={TripMenuScreen} options={{ title: 'Gestion des Trajets' }} />
    <Stack.Screen name="TripList" component={TripListScreen} options={{ title: 'Liste des Trajets' }} />
    <Stack.Screen name="AddTrip" component={AddTripScreen} options={{ title: 'Ajouter un Trajet' }} />
    <Stack.Screen name="EditTrip" component={EditTripScreen} options={{ title: 'Modifier un Trajet' }} />
    <Stack.Screen name="DeleteTrip" component={DeleteTripScreen} options={{ title: 'Supprimer un Trajet' }} />
  </Stack.Navigator>
);

export default TripManagementStack;
