import { createReducer, on } from '@ngrx/store';
import { PhysicalHealthState, initialPhysicalHealthState } from '../app.state';
import * as PhysicalHealthActions from '../actions/physical-health.actions';

export const physicalHealthReducer = createReducer(
  initialPhysicalHealthState,
  on(PhysicalHealthActions.updatePhysicalHealthForm, (state, { formData }) => ({
    ...state,
    formData: { ...state.formData, ...formData }
  })),
  on(PhysicalHealthActions.submitPhysicalHealthForm, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(PhysicalHealthActions.submitPhysicalHealthFormSuccess, (state, { response }) => ({
    ...state,
    loading: false,
    response,
    error: null
  })),
  on(PhysicalHealthActions.submitPhysicalHealthFormFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  on(PhysicalHealthActions.setPhysicalHealthStep, (state, { step }) => ({
    ...state,
    currentStep: step
  })),
  on(PhysicalHealthActions.resetPhysicalHealthForm, () => initialPhysicalHealthState)
);
