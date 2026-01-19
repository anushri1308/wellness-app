import { createAction, props } from '@ngrx/store';
import { PhysicalHealthForm, PhysicalHealthResponse } from '../../models/physical-health.model';

export const updatePhysicalHealthForm = createAction(
  '[Physical Health] Update Form',
  props<{ formData: Partial<PhysicalHealthForm> }>()
);

export const submitPhysicalHealthForm = createAction(
  '[Physical Health] Submit Form',
  props<{ formData: PhysicalHealthForm }>()
);

export const submitPhysicalHealthFormSuccess = createAction(
  '[Physical Health] Submit Form Success',
  props<{ response: PhysicalHealthResponse }>()
);

export const submitPhysicalHealthFormFailure = createAction(
  '[Physical Health] Submit Form Failure',
  props<{ error: string }>()
);

export const setPhysicalHealthStep = createAction(
  '[Physical Health] Set Step',
  props<{ step: number }>()
);

export const resetPhysicalHealthForm = createAction(
  '[Physical Health] Reset Form'
);
