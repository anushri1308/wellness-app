import { createFeatureSelector, createSelector } from '@ngrx/store';
import { PhysicalHealthState } from '../app.state';

export const selectPhysicalHealthState = createFeatureSelector<PhysicalHealthState>('physicalHealth');

export const selectPhysicalHealthFormData = createSelector(
  selectPhysicalHealthState,
  (state) => state.formData
);

export const selectPhysicalHealthLoading = createSelector(
  selectPhysicalHealthState,
  (state) => state.loading
);

export const selectPhysicalHealthError = createSelector(
  selectPhysicalHealthState,
  (state) => state.error
);

export const selectPhysicalHealthResponse = createSelector(
  selectPhysicalHealthState,
  (state) => state.response
);

export const selectPhysicalHealthCurrentStep = createSelector(
  selectPhysicalHealthState,
  (state) => state.currentStep
);
