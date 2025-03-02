import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Home: undefined;
  DriverManagement: NavigatorScreenParams<DriverManagementStackParamList>;
};

export type DriverManagementStackParamList = {
  DriverList: undefined;
  AddDriver: undefined;
  EditDriver: { driverId: number };
  DeleteDriver: { driverId: number };
};