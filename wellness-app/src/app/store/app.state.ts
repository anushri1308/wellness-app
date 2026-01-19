import { PhysicalHealthForm, PhysicalHealthResponse } from '../models/physical-health.model';
import { MentalHealthForm, MentalHealthResponse } from '../models/mental-health.model';

export interface PhysicalHealthState {
  formData: Partial<PhysicalHealthForm>;
  loading: boolean;
  error: string | null;
  response: PhysicalHealthResponse | null;
  currentStep: number;
}

export interface MentalHealthState {
  formData: Partial<MentalHealthForm>;
  loading: boolean;
  error: string | null;
  response: MentalHealthResponse | null;
  currentStep: number;
}

export interface AppState {
  physicalHealth: PhysicalHealthState;
  mentalHealth: MentalHealthState;
}

export const initialPhysicalHealthState: PhysicalHealthState = {
  formData: {},
  loading: false,
  error: null,
  response: null,
  currentStep: 0
};

export const initialMentalHealthState: MentalHealthState = {
  formData: {},
  loading: false,
  error: null,
  response: null,
  currentStep: 0
};
