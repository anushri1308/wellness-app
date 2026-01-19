export interface PhysicalHealthForm {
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
  };

  // Medical History
  medicalHistory: {
    hasChronicIllness: boolean;
    chronicIllnesses?: string[];
    currentMedications: boolean;
    medicationsList?: string;
    allergies: boolean;
    allergyDetails?: string;
    previousSurgeries: boolean;
    surgeryDetails?: string;
  };

  // Physical Symptoms
  physicalSymptoms: {
    experiencingPain: boolean;
    painLocation?: string;
    painLevel?: number;
    symptomsList: string[];
    symptomsDescription?: string;
    symptomDuration: string;
  };

  // Lifestyle
  lifestyle: {
    exerciseFrequency: string;
    dietType: string;
    sleepHours: number;
    smokingStatus: string;
    alcoholConsumption: string;
    stressLevel: number;
  };

  // Vital Signs
  vitalSigns: {
    height: number;
    weight: number;
    bloodPressure?: string;
    heartRate?: number;
    bodyTemperature?: number;
  };

  // Additional Information
  additionalInfo: {
    reasonForVisit: string;
    urgencyLevel: string;
    preferredContactTime: string;
    additionalNotes?: string;
  };
}

export interface PhysicalHealthResponse {
  success: boolean;
  message: string;
  assignedClinic?: string;
  appointmentId?: string;
}
