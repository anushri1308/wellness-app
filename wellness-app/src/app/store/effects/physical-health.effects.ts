import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, exhaustMap, switchMap } from 'rxjs/operators';
import * as PhysicalHealthActions from '../actions/physical-health.actions';
import { AssessmentService } from '../../services/assessment.service';

@Injectable()
export class PhysicalHealthEffects {

  submitPhysicalHealthForm$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PhysicalHealthActions.submitPhysicalHealthForm),

      switchMap(({ formData }) =>
        this.assessmentService.submitPhysicalHealthForm(formData).pipe(

          map(response =>
            PhysicalHealthActions.submitPhysicalHealthFormSuccess({ response })
          ),

          catchError(error =>
            of(
              PhysicalHealthActions.submitPhysicalHealthFormFailure({
                error: error.message || 'Submission failed'
              })
            )
          )
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private assessmentService: AssessmentService
  ) {}
}
