import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { PhysicalHealthForm, PhysicalHealthResponse } from '../models/physical-health.model';
import { MentalHealthForm, MentalHealthResponse } from '../models/mental-health.model';

@Injectable({
  providedIn: 'root'
})
export class AssessmentService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  submitPhysicalHealthForm(formData: PhysicalHealthForm): Observable<PhysicalHealthResponse> {
    // For demo purposes, returning mock data. Replace with actual HTTP call:
    // return this.http.post<PhysicalHealthResponse>(`${this.apiUrl}/physical-health`, formData);
    const clinic = this.getClinicByPinCode(formData.personalDetails.pinCode, 'physical');
    return this.http.post<PhysicalHealthResponse>(
      `${this.apiUrl}/physical-health`,
      {
        ...formData,
        success: true,
        message: 'Your physical health assessment submitted successfully',
        assignedClinic: clinic.name,
        appointmentId: 'PH-' + Date.now()
      }
    );
    
    // return of({
    //   success: true,
    //   message: 'Your physical health assessment has been submitted successfully!',
    //   assignedClinic: clinic.name,
    //   appointmentId: 'PH-' + Date.now()
    // }).pipe(delay(1000));
  }

  submitMentalHealthForm(formData: MentalHealthForm): Observable<MentalHealthResponse> {
    // For demo purposes, returning mock data. Replace with actual HTTP call:
    // return this.http.post<MentalHealthResponse>(`${this.apiUrl}/mental-health`, formData);
    
     const clinic = this.getClinicByPinCode(formData.personalDetails.pinCode, 'mental');
     const urgentCare = this.checkUrgency(formData);
     return this.http.post<MentalHealthResponse>(
      `${this.apiUrl}/mental-health`,
      {
        ...formData,
        success: true,
        urgentCareRequired: urgentCare,
        assignedCounselor: clinic.name,
        message: urgentCare
          ? 'Urgent case: counselor will contact you within 24 hours'
          : 'Mental health assessment submitted successfully',
        appointmentId: 'MH-' + Date.now()
      }
    );
    // return of({
    //   success: true,
    //   message: urgentCare 
    //     ? 'Your request has been marked as urgent. A counselor will contact you within 24 hours.'
    //     : 'Your mental health assessment has been submitted successfully!',
    //   assignedCounselor: clinic.name,
    //   appointmentId: 'MH-' + Date.now(),
    //   urgentCareRequired: urgentCare
    // }).pipe(delay(1000));
  }

  private getClinicByPinCode(pinCode: string, type: 'physical' | 'mental'): any {
    // Mock clinic assignment logic based on pin code
    const clinics = {
      physical: {
        '110001': { name: 'Central Delhi Physical Health Clinic', email: 'central@wellness.com' },
        '110002': { name: 'North Delhi Physical Health Clinic', email: 'north@wellness.com' },
        default: { name: 'Anushri Gupta Wellness Clinic - Physical', email: 'physical@wellness.com' }
      },
      mental: {
        '110001': { name: 'Central Delhi Mental Health Center', email: 'mental-central@wellness.com' },
        '110002': { name: 'North Delhi Mental Health Center', email: 'mental-north@wellness.com' },
        default: { name: 'Anushri Gupta Wellness Clinic - Mental', email: 'mental@wellness.com' }
      }
    };

    return (clinics[type] as Record<string, { name: string; email: string }>)[pinCode] 
       || clinics[type].default;

  }

  private checkUrgency(formData: MentalHealthForm): boolean {
    return formData.depressionScreening?.suicidalThoughts || 
           formData.additionalInfo?.urgencyLevel === 'emergency';
  }

  // Email notification service (to be implemented with backend)
  sendEmailNotification(email: string, formType: string, data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/send-notification`, {
      email,
      formType,
      data
    });
  }
}
