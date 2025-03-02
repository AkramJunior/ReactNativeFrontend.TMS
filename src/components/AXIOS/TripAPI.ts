import apiClient from '../../components/AXIOS/apiClient';
import { Trip } from '../../screens/types/Trip';
import { DriverAPI } from './DriverAPI';
import { VehicleAPI } from './VehicleAPI';

export const TripAPI = {
  create: (trip: Trip) => apiClient.post('/trajets', {
    pointDepart: trip.pointDepart,
    pointArrivee: trip.pointArrivee,
    dateDepart: trip.dateDepart,
    dateArrivee: trip.dateArrivee,
    conducteurId: trip.conducteurId,
    vehiculeId: trip.vehiculeId
  }),

  getAll: () => apiClient.get<Trip[]>('/trajets'),
  getById: (id: number) => apiClient.get<Trip>(`/trajets/${id}`),
  update: (id: number, trip: Trip) => apiClient.put(`/trajets/${id}`, trip),
  delete: (id: number) => apiClient.delete(`/trajets/${id}`),

  // Utilisation directe des API existantes
  getAllDrivers: DriverAPI.getAll,
  getAllVehicles: VehicleAPI.getAll,

  createDriver: DriverAPI.create,
  createVehicle: VehicleAPI.create,
};
