import { createAction, props } from '@ngrx/store';
import { MentalHealthForm, MentalHealthResponse } from '../../models/mental-health.model';

export const updateMentalHealthForm = createAction(
  '[Mental Health] Update Form',
  props<{ formData: Partial<MentalHealthForm> }>()
);

export const submitMentalHealthForm = createAction(
  '[Mental Health] Submit Form',
  props<{ formData: MentalHealthForm }>()
);

export const submitMentalHealthFormSuccess = createAction(
  '[Mental Health] Submit Form Success',
  props<{ response: MentalHealthResponse }>()
);

export const submitMentalHealthFormFailure = createAction(
  '[Mental Health] Submit Form Failure',
  props<{ error: string }>()
);

export const setMentalHealthStep = createAction(
  '[Mental Health] Set Step',
  props<{ step: number }>()
);

export const resetMentalHealthForm = createAction(
  '[Mental Health] Reset Form'
);
