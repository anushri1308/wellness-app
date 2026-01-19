import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, exhaustMap, switchMap } from 'rxjs/operators';
import * as MentalHealthActions from '../actions/mental-health.actions';
import { AssessmentService } from '../../services/assessment.service';

@Injectable()
export class MentalHealthEffects {

  submitMentalHealthForm$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MentalHealthActions.submitMentalHealthForm),

      switchMap(({ formData }) =>
        this.assessmentService.submitMentalHealthForm(formData).pipe(

          map(response =>
            MentalHealthActions.submitMentalHealthFormSuccess({ response })
          ),

          catchError(error =>
            of(
              MentalHealthActions.submitMentalHealthFormFailure({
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
