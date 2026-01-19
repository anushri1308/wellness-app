import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface WellnessService {
  title: string;
  description: string;
  icon: string;
  route: string;
  color: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  services: WellnessService[] = [
    {
      title: 'Physical Health Assessment',
      description: 'Comprehensive evaluation of your physical health including vital signs, symptoms, medical history, and lifestyle factors.',
      icon: 'fitness_center',
      route: '/physical-health',
      color: '#4CAF50'
    },
    {
      title: 'Mental Health Consultation',
      description: 'Professional mental health screening including depression, anxiety, stress levels, and personalized counseling recommendations.',
      icon: 'psychology',
      route: '/mental-health',
      color: '#2196F3'
    },
    {
      title: 'Wellness Programs',
      description: 'Customized wellness programs designed to improve your overall health and wellbeing through holistic approaches.',
      icon: 'spa',
      route: '/home',
      color: '#9C27B0'
    },
    {
      title: '24/7 Support',
      description: 'Round-the-clock availability for urgent consultations and continuous support for your wellness journey.',
      icon: 'support_agent',
      route: '/contact',
      color: '#FF9800'
    }
  ];

  features = [
    {
      icon: 'verified_user',
      title: 'Confidential',
      description: 'Your information is kept completely private and secure'
    },
    {
      icon: 'speed',
      title: 'Quick Response',
      description: 'Fast assessment and immediate clinic assignment'
    },
    {
      icon: 'location_on',
      title: 'Location-Based',
      description: 'Automatically matched with nearest clinic by pin code'
    },
    {
      icon: 'email',
      title: 'Instant Notifications',
      description: 'Immediate email notifications to assigned clinics'
    }
  ];

  constructor(private router: Router) {}

  navigateToAssessment(route: string) {
    this.router.navigate([route]);
  }
}
