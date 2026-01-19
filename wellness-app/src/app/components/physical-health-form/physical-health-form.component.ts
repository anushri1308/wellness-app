import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AppState } from '../../store/app.state';
import * as PhysicalHealthActions from '../../store/actions/physical-health.actions';
import * as PhysicalHealthSelectors from '../../store/selectors/physical-health.selectors';

@Component({
  selector: 'app-physical-health-form',
  templateUrl: './physical-health-form.component.html',
  styleUrls: ['./physical-health-form.component.css']
})
export class PhysicalHealthFormComponent implements OnInit, OnDestroy {
  physicalHealthForm!: FormGroup;
  currentStep = 0;
  loading$ = this.store.select(PhysicalHealthSelectors.selectPhysicalHealthLoading);
  private destroy$ = new Subject<void>();

  chronicIllnessesList = ['Diabetes', 'Hypertension', 'Heart Disease', 'Asthma', 'Arthritis', 'Other'];
  symptomsList = ['Fever', 'Cough', 'Headache', 'Fatigue', 'Body Pain', 'Nausea', 'Dizziness'];
  exerciseOptions = ['Never', 'Rarely (1-2 times/month)', 'Sometimes (1-2 times/week)', 'Often (3-5 times/week)', 'Daily'];
  dietOptions = ['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Mixed', 'Other'];
  smokingOptions = ['Never', 'Former Smoker', 'Occasional', 'Regular'];
  alcoholOptions = ['Never', 'Rarely', 'Occasionally', 'Regularly'];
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
    this.physicalHealthForm = this.fb.group({
      personalDetails: this.fb.group({
        fullName: ['', Validators.required],
        age: ['', [Validators.required, Validators.min(1), Validators.max(120)]],
        gender: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
        address: ['', Validators.required],
        pinCode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
        city: ['', Validators.required],
        state: ['', Validators.required]
      }),
      medicalHistory: this.fb.group({
        hasChronicIllness: [false],
        chronicIllnesses: [[]],
        currentMedications: [false],
        medicationsList: [''],
        allergies: [false],
        allergyDetails: [''],
        previousSurgeries: [false],
        surgeryDetails: ['']
      }),
      physicalSymptoms: this.fb.group({
        experiencingPain: [false],
        painLocation: [''],
        painLevel: [0],
        symptomsList: [[]],
        symptomsDescription: [''],
        symptomDuration: ['', Validators.required]
      }),
      lifestyle: this.fb.group({
        exerciseFrequency: ['', Validators.required],
        dietType: ['', Validators.required],
        sleepHours: ['', [Validators.required, Validators.min(0), Validators.max(24)]],
        smokingStatus: ['', Validators.required],
        alcoholConsumption: ['', Validators.required],
        stressLevel: [5]
      }),
      vitalSigns: this.fb.group({
        height: ['', [Validators.required, Validators.min(50), Validators.max(250)]],
        weight: ['', [Validators.required, Validators.min(20), Validators.max(300)]],
        bloodPressure: [''],
        heartRate: [''],
        bodyTemperature: ['']
      }),
      additionalInfo: this.fb.group({
        reasonForVisit: ['', Validators.required],
        urgencyLevel: ['Routine', Validators.required],
        preferredContactTime: ['', Validators.required],
        additionalNotes: ['']
      })
    });
  }

  setupFormWatchers() {
    // Medical History conditional validators
    this.medicalHistoryGroup.get('hasChronicIllness')?.valueChanges.subscribe(value => {
      if (value) {
        this.medicalHistoryGroup.get('chronicIllnesses')?.setValidators(Validators.required);
      } else {
        this.medicalHistoryGroup.get('chronicIllnesses')?.clearValidators();
      }
      this.medicalHistoryGroup.get('chronicIllnesses')?.updateValueAndValidity();
    });

    this.medicalHistoryGroup.get('currentMedications')?.valueChanges.subscribe(value => {
      if (value) {
        this.medicalHistoryGroup.get('medicationsList')?.setValidators(Validators.required);
      } else {
        this.medicalHistoryGroup.get('medicationsList')?.clearValidators();
      }
      this.medicalHistoryGroup.get('medicationsList')?.updateValueAndValidity();
    });

    // Physical Symptoms conditional validators
    this.physicalSymptomsGroup.get('experiencingPain')?.valueChanges.subscribe(value => {
      if (value) {
        this.physicalSymptomsGroup.get('painLocation')?.setValidators(Validators.required);
        this.physicalSymptomsGroup.get('painLevel')?.setValidators([Validators.required, Validators.min(1)]);
      } else {
        this.physicalSymptomsGroup.get('painLocation')?.clearValidators();
        this.physicalSymptomsGroup.get('painLevel')?.clearValidators();
      }
      this.physicalSymptomsGroup.get('painLocation')?.updateValueAndValidity();
      this.physicalSymptomsGroup.get('painLevel')?.updateValueAndValidity();
    });
  }

  subscribeToStore() {
    this.store.select(PhysicalHealthSelectors.selectPhysicalHealthResponse)
      .pipe(takeUntil(this.destroy$))
      .subscribe(response => {
        if (response) {
          this.snackBar.open(response.message, 'Close', {
            duration: 5000,
            panelClass: ['success-snackbar']
          });
        }
      });

    this.store.select(PhysicalHealthSelectors.selectPhysicalHealthError)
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
    return this.physicalHealthForm.get('personalDetails') as FormGroup;
  }

  get medicalHistoryGroup(): FormGroup {
    return this.physicalHealthForm.get('medicalHistory') as FormGroup;
  }

  get physicalSymptomsGroup(): FormGroup {
    return this.physicalHealthForm.get('physicalSymptoms') as FormGroup;
  }

  get lifestyleGroup(): FormGroup {
    return this.physicalHealthForm.get('lifestyle') as FormGroup;
  }

  get vitalSignsGroup(): FormGroup {
    return this.physicalHealthForm.get('vitalSigns') as FormGroup;
  }

  get additionalInfoGroup(): FormGroup {
    return this.physicalHealthForm.get('additionalInfo') as FormGroup;
  }

  nextStep() {
    if (this.isStepValid(this.currentStep)) {
      this.currentStep++;
      this.store.dispatch(PhysicalHealthActions.updatePhysicalHealthForm({
        formData: this.physicalHealthForm.value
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
      this.medicalHistoryGroup,
      this.physicalSymptomsGroup,
      this.lifestyleGroup,
      this.vitalSignsGroup,
      this.additionalInfoGroup
    ];
    return groups[step]?.valid || false;
  }

  onSubmit() {
    if (this.physicalHealthForm.valid) {
      this.store.dispatch(PhysicalHealthActions.submitPhysicalHealthForm({
        formData: this.physicalHealthForm.value
      }));
    } else {
      this.snackBar.open('Please complete all required fields', 'Close', { duration: 3000 });
    }
  }

  resetForm() {
    this.physicalHealthForm.reset();
    this.currentStep = 0;
    this.store.dispatch(PhysicalHealthActions.resetPhysicalHealthForm());
  }
}
