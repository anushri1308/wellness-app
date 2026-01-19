import { createReducer, on } from '@ngrx/store';
import { MentalHealthState, initialMentalHealthState } from '../app.state';
import * as MentalHealthActions from '../actions/mental-health.actions';

export const mentalHealthReducer = createReducer(
  initialMentalHealthState,
  on(MentalHealthActions.updateMentalHealthForm, (state, { formData }) => ({
    ...state,
    formData: { ...state.formData, ...formData }
  })),
  on(MentalHealthActions.submitMentalHealthForm, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(MentalHealthActions.submitMentalHealthFormSuccess, (state, { response }) => ({
    ...state,
    loading: false,
    response,
    error: null
  })),
  on(MentalHealthActions.submitMentalHealthFormFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  on(MentalHealthActions.setMentalHealthStep, (state, { step }) => ({
    ...state,
    currentStep: step
  })),
  on(MentalHealthActions.resetMentalHealthForm, () => initialMentalHealthState)
);
