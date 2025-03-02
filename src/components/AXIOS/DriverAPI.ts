import apiClient from './apiClient';
import { Driver } from '../../screens/types/Driver';

export const DriverAPI = {

  create: (driver: Driver) => apiClient.post('/conducteurs', {
            nom: driver.nom,
            prenom: driver.prenom,
            permis: driver.permis,
            telephone: driver.telephone,
            disponible: driver.disponible
        }),
  getAll: () => apiClient.get<Driver[]>('/conducteurs'),
  getById: (id: number) => apiClient.get<Driver>(`/conducteurs/${id}`),
  //create: (driver: Driver) => apiClient.post('/conducteurs', driver),
  update: (id: number, driver: Driver) => apiClient.put(`/conducteurs/${id}`, driver),
  delete: (id: number) => apiClient.delete(`/conducteurs/${id}`)


};