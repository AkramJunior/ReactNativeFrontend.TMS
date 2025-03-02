import apiClient from './apiClient';
import { Vehicle } from '../../screens/types/Vehicle';

export const VehicleAPI = {
  create: (vehicle: Vehicle) => apiClient.post('/vehicules', {
    marque: vehicle.marque,
    modele: vehicle.modele,
    immatriculation: vehicle.immatriculation,
    disponible: vehicle.disponible
  }),
  getAll: () => apiClient.get<Vehicle[]>('/vehicules'),
  getById: (id: number) => apiClient.get<Vehicle>(`/vehicules/${id}`),
  update: (id: number, vehicle: Vehicle) => apiClient.put(`/vehicules/${id}`, vehicle),
  delete: (id: number) => apiClient.delete(`/vehicules/${id}`)
};
