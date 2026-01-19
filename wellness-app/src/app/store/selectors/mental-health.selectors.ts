import { createFeatureSelector, createSelector } from '@ngrx/store';
import { MentalHealthState } from '../app.state';

export const selectMentalHealthState = createFeatureSelector<MentalHealthState>('mentalHealth');

export const selectMentalHealthFormData = createSelector(
  selectMentalHealthState,
  (state) => state.formData
);

export const selectMentalHealthLoading = createSelector(
  selectMentalHealthState,
  (state) => state.loading
);

export const selectMentalHealthError = createSelector(
  selectMentalHealthState,
  (state) => state.error
);

export const selectMentalHealthResponse = createSelector(
  selectMentalHealthState,
  (state) => state.response
);

export const selectMentalHealthCurrentStep = createSelector(
  selectMentalHealthState,
  (state) => state.currentStep
);
