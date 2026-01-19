export interface MentalHealthForm {
  // Personal Details
  personalDetails: {
    fullName: string;
    age: number;
    gender: string;
    email: string;
    phone: string;
    address: string;
    pinCode: string;
    city: string;
    state: string;
    emergencyContact?: string;
    emergencyPhone?: string;
  };

  // Mental Health History
  mentalHealthHistory: {
    previousDiagnosis: boolean;
    diagnosisList?: string[];
    currentTreatment: boolean;
    treatmentType?: string;
    medicationForMentalHealth: boolean;
    medicationsList?: string;
    previousTherapy: boolean;
    therapyDuration?: string;
  };

  // Current Mental State
  currentMentalState: {
    moodRating: number;
    anxietyLevel: number;
    stressLevel: number;
    sleepQuality: string;
    appetiteChanges: boolean;
    concentrationIssues: boolean;
    socialWithdrawal: boolean;
  };

  // Depression Screening
  depressionScreening: {
    feelingDown: string;
    lossOfInterest: string;
    energyLevel: string;
    selfWorthFeelings: string;
    suicidalThoughts: boolean;
    panicAttacks: boolean;
  };

  // Life Stressors
  lifeStressors: {
    workRelatedStress: boolean;
    relationshipIssues: boolean;
    financialStress: boolean;
    familyProblems: boolean;
    healthConcerns: boolean;
    otherStressors?: string;
  };

  // Coping Mechanisms
  copingMechanisms: {
    supportSystem: string[];
    copingStrategies: string[];
    exerciseRoutine: boolean;
    meditationPractice: boolean;
    hobbyEngagement: boolean;
  };

  // Substance Use
  substanceUse: {
    alcoholUse: string;
    tobaccoUse: string;
    drugUse: boolean;
    substanceDetails?: string;
  };

  // Additional Information
  additionalInfo: {
    reasonForConsultation: string;
    urgencyLevel: string;
    preferredTherapyType: string;
    preferredContactTime: string;
    additionalNotes?: string;
  };
}

export interface MentalHealthResponse {
  success: boolean;
  message: string;
  assignedCounselor?: string;
  appointmentId?: string;
  urgentCareRequired?: boolean;
}
