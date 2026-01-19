import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../environments/environment';
import { Clinic } from '../models/clinic.model';

@Injectable({
  providedIn: 'root'
})
export class ClinicService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getClinicsByType(type: 'physical' | 'mental' | 'both'): Observable<Clinic[]> {
    // Mock data for demo. Replace with actual API call:
    // return this.http.get<Clinic[]>(`${this.apiUrl}/clinics?type=${type}`);
    
    const mockClinics: Clinic[] = [
      {
        id: '1',
        name: 'Anushri Gupta Wellness Clinic',
        type: 'both',
        email: 'contact@anushrigupta.com',
        phone: '9315096678',
        address: 'New Delhi, India',
        pinCodes: ['110001', '110002', '110003'],
        city: 'New Delhi',
        state: 'Delhi',
        location: {
          lat: 28.6139,
          lng: 77.2090
        },
        services: ['Physical Health Assessment', 'Mental Health Counseling', 'Wellness Programs'],
        availableTimings: '24/7'
      }
    ];

    return of(mockClinics.filter(c => c.type === type || c.type === 'both'));
  }

  getClinicByPinCode(pinCode: string): Observable<Clinic | null> {
    // Replace with actual API call
    return of(null);
  }

  getMainClinicLocation(): { lat: number; lng: number; address: string } {
    return environment.clinicLocation;
  }
}
