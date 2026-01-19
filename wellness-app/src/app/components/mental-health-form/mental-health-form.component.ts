import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AppState } from '../../store/app.state';
import * as MentalHealthActions from '../../store/actions/mental-health.actions';
import * as MentalHealthSelectors from '../../store/selectors/mental-health.selectors';

@Component({
  selector: 'app-mental-health-form',
  templateUrl: './mental-health-form.component.html',
  styleUrls: ['./mental-health-form.component.css']
})
export class MentalHealthFormComponent implements OnInit, OnDestroy {
  mentalHealthForm!: FormGroup;
  currentStep = 0;
  loading$ = this.store.select(MentalHealthSelectors.selectMentalHealthLoading);
  private destroy$ = new Subject<void>();

  diagnosisList = ['Depression', 'Anxiety', 'PTSD', 'Bipolar Disorder', 'OCD', 'Other'];
  treatmentTypes = ['Medication', 'Therapy', 'Both', 'None'];
  sleepQualityOptions = ['Excellent', 'Good', 'Fair', 'Poor', 'Very Poor'];
  frequencyOptions = ['Never', 'Rarely', 'Sometimes', 'Often', 'Very Often', 'Always'];
  supportSystemOptions = ['Family', 'Friends', 'Partner', 'Therapist', 'Support Group', 'None'];
  copingStrategiesOptions = ['Exercise', 'Meditation', 'Journaling', 'Art/Music', 'Talking to someone', 'Other'];
  substanceOptions = ['Never', 'Rarely', 'Occasionally', 'Frequently', 'Daily'];
  therapyTypes = ['Individual Therapy', 'Group Therapy', 'Online Therapy', 'In-Person Therapy', 'No Preference'];
  urgencyLevels = ['Routine', 'Moderate', 'Urgent', 'Emergency'];

  constructor(
    private fb: FormBuilder,
    private store: Store<AppState>,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.initializeForm();
    this.setupFormWatchers();
    this.subscribeToStore();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  initializeForm() {
    this.mentalHealthForm = this.fb.group({
      personalDetails: this.fb.group({
        fullName: ['', Validators.required],
        age: ['', [Validators.required, Validators.min(1), Validators.max(120)]],
        gender: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
        address: ['', Validators.required],
        pinCode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
        city: ['', Validators.required],
        state: ['', Validators.required],
        emergencyContact: [''],
        emergencyPhone: ['']
      }),
      mentalHealthHistory: this.fb.group({
        previousDiagnosis: [false],
        diagnosisList: [[]],
        currentTreatment: [false],
        treatmentType: [''],
        medicationForMentalHealth: [false],
        medicationsList: [''],
        previousTherapy: [false],
        therapyDuration: ['']
      }),
      currentMentalState: this.fb.group({
        moodRating: [5],
        anxietyLevel: [5],
        stressLevel: [5],
        sleepQuality: ['', Validators.required],
        appetiteChanges: [false],
        concentrationIssues: [false],
        socialWithdrawal: [false]
      }),
      depressionScreening: this.fb.group({
        feelingDown: ['', Validators.required],
        lossOfInterest: ['', Validators.required],
        energyLevel: ['', Validators.required],
        selfWorthFeelings: ['', Validators.required],
        suicidalThoughts: [false],
        panicAttacks: [false]
      }),
      lifeStressors: this.fb.group({
        workRelatedStress: [false],
        relationshipIssues: [false],
        financialStress: [false],
        familyProblems: [false],
        healthConcerns: [false],
        otherStressors: ['']
      }),
      copingMechanisms: this.fb.group({
        supportSystem: [[]],
        copingStrategies: [[]],
        exerciseRoutine: [false],
        meditationPractice: [false],
        hobbyEngagement: [false]
      }),
      substanceUse: this.fb.group({
        alcoholUse: ['Never', Validators.required],
        tobaccoUse: ['Never', Validators.required],
        drugUse: [false],
        substanceDetails: ['']
      }),
      additionalInfo: this.fb.group({
        reasonForConsultation: ['', Validators.required],
        urgencyLevel: ['Routine', Validators.required],
        preferredTherapyType: ['', Validators.required],
        preferredContactTime: ['', Validators.required],
        additionalNotes: ['']
      })
    });
  }

  setupFormWatchers() {
    // Mental Health History conditional validators
    this.mentalHealthHistoryGroup.get('previousDiagnosis')?.valueChanges.subscribe(value => {
      if (value) {
        this.mentalHealthHistoryGroup.get('diagnosisList')?.setValidators(Validators.required);
      } else {
        this.mentalHealthHistoryGroup.get('diagnosisList')?.clearValidators();
      }
      this.mentalHealthHistoryGroup.get('diagnosisList')?.updateValueAndValidity();
    });

    this.mentalHealthHistoryGroup.get('currentTreatment')?.valueChanges.subscribe(value => {
      if (value) {
        this.mentalHealthHistoryGroup.get('treatmentType')?.setValidators(Validators.required);
      } else {
        this.mentalHealthHistoryGroup.get('treatmentType')?.clearValidators();
      }
      this.mentalHealthHistoryGroup.get('treatmentType')?.updateValueAndValidity();
    });

    this.substanceUseGroup.get('drugUse')?.valueChanges.subscribe(value => {
      if (value) {
        this.substanceUseGroup.get('substanceDetails')?.setValidators(Validators.required);
      } else {
        this.substanceUseGroup.get('substanceDetails')?.clearValidators();
      }
      this.substanceUseGroup.get('substanceDetails')?.updateValueAndValidity();
    });

    // Alert for suicide risk
    this.depressionScreeningGroup.get('suicidalThoughts')?.valueChanges.subscribe(value => {
      if (value) {
        this.snackBar.open('Your safety is our priority. Please consider contacting emergency services or call 9315096678', 'OK', {
          duration: 10000,
          panelClass: ['warning-snackbar']
        });
      }
    });
  }

  subscribeToStore() {
    this.store.select(MentalHealthSelectors.selectMentalHealthResponse)
      .pipe(takeUntil(this.destroy$))
      .subscribe(response => {
        if (response) {
          this.snackBar.open(response.message, 'Close', {
            duration: 5000,
            panelClass: ['success-snackbar']
          });
        }
      });

    this.store.select(MentalHealthSelectors.selectMentalHealthError)
      .pipe(takeUntil(this.destroy$))
      .subscribe(error => {
        if (error) {
          this.snackBar.open(error, 'Close', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      });
  }

  get personalDetailsGroup(): FormGroup {
    return this.mentalHealthForm.get('personalDetails') as FormGroup;
  }

  get mentalHealthHistoryGroup(): FormGroup {
    return this.mentalHealthForm.get('mentalHealthHistory') as FormGroup;
  }

  get currentMentalStateGroup(): FormGroup {
    return this.mentalHealthForm.get('currentMentalState') as FormGroup;
  }

  get depressionScreeningGroup(): FormGroup {
    return this.mentalHealthForm.get('depressionScreening') as FormGroup;
  }

  get lifeStressorsGroup(): FormGroup {
    return this.mentalHealthForm.get('lifeStressors') as FormGroup;
  }

  get copingMechanismsGroup(): FormGroup {
    return this.mentalHealthForm.get('copingMechanisms') as FormGroup;
  }

  get substanceUseGroup(): FormGroup {
    return this.mentalHealthForm.get('substanceUse') as FormGroup;
  }

  get additionalInfoGroup(): FormGroup {
    return this.mentalHealthForm.get('additionalInfo') as FormGroup;
  }

  nextStep() {
    if (this.isStepValid(this.currentStep)) {
      this.currentStep++;
      this.store.dispatch(MentalHealthActions.updateMentalHealthForm({
        formData: this.mentalHealthForm.value
      }));
    } else {
      this.snackBar.open('Please fill all required fields', 'Close', { duration: 3000 });
    }
  }

  previousStep() {
    this.currentStep--;
  }

  isStepValid(step: number): boolean {
    const groups = [
      this.personalDetailsGroup,
      this.mentalHealthHistoryGroup,
      this.currentMentalStateGroup,
      this.depressionScreeningGroup,
      this.lifeStressorsGroup,
      this.copingMechanismsGroup,
      this.substanceUseGroup,
      this.additionalInfoGroup
    ];
    return groups[step]?.valid || false;
  }

  onSubmit() {
    if (this.mentalHealthForm.valid) {
      this.store.dispatch(MentalHealthActions.submitMentalHealthForm({
        formData: this.mentalHealthForm.value
      }));
    } else {
      this.snackBar.open('Please complete all required fields', 'Close', { duration: 3000 });
    }
  }

  resetForm() {
    this.mentalHealthForm.reset();
    this.currentStep = 0;
    this.store.dispatch(MentalHealthActions.resetMentalHealthForm());
  }
}
