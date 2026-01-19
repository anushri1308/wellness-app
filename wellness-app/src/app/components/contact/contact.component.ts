import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  ownerDetails = {
    name: 'Anushri Gupta',
    phone: '9315096678',
    email: 'contact@anushrigupta.com',
    availability: 'Available 24/7 for your wellness needs',
    address: 'New Delhi, India'
  };

  services = [
    'Physical Health Assessments',
    'Mental Health Counseling',
    'Wellness Programs',
    'Emergency Consultations',
    'Lifestyle Coaching',
    'Stress Management'
  ];
}
