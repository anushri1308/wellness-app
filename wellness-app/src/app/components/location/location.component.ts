import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ClinicService } from '../../services/clinic.service';
import { environment } from '../../../environments/environment';

declare var google: any;

@Component({
  selector: 'app-location',
  templateUrl: './location.component.html',
  styleUrls: ['./location.component.css']
})
export class LocationComponent implements OnInit, AfterViewInit {
  clinicLocation: any;
  map: any;
  mapLoaded = false;

  constructor(private clinicService: ClinicService) {}

  ngOnInit() {
    this.clinicLocation = this.clinicService.getMainClinicLocation();
    this.loadGoogleMapsScript();
  }

  ngAfterViewInit() {
    // Map will be initialized after script loads
  }

  loadGoogleMapsScript() {
    // Check if Google Maps is already loaded
    if (typeof google !== 'undefined' && google.maps) {
      this.initializeMap();
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${environment.googleMapsApiKey}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      this.mapLoaded = true;
      this.initializeMap();
    };
    script.onerror = () => {
      console.error('Google Maps failed to load. Please check your API key.');
      this.mapLoaded = false;
    };
    document.head.appendChild(script);
  }

  initializeMap() {
    if (!this.clinicLocation) return;

    const mapElement = document.getElementById('map');
    if (!mapElement) return;

    try {
      this.map = new google.maps.Map(mapElement, {
        center: { 
          lat: this.clinicLocation.lat, 
          lng: this.clinicLocation.lng 
        },
        zoom: 15,
        mapTypeControl: true,
        streetViewControl: true,
        fullscreenControl: true
      });

      // Add marker
      const marker = new google.maps.Marker({
        position: { 
          lat: this.clinicLocation.lat, 
          lng: this.clinicLocation.lng 
        },
        map: this.map,
        title: 'Anushri Gupta Wellness Clinic',
        animation: google.maps.Animation.DROP
      });

      // Add info window
      const infoWindow = new google.maps.InfoWindow({
        content: `
          <div style="padding: 10px;">
            <h3 style="margin: 0 0 10px 0;">Anushri Gupta Wellness Clinic</h3>
            <p style="margin: 5px 0;"><strong>Phone:</strong> 9315096678</p>
            <p style="margin: 5px 0;"><strong>Available:</strong> 24/7</p>
            <p style="margin: 5px 0;">${this.clinicLocation.address}</p>
          </div>
        `
      });

      marker.addListener('click', () => {
        infoWindow.open(this.map, marker);
      });

      // Open info window by default
      infoWindow.open(this.map, marker);

      this.mapLoaded = true;
    } catch (error) {
      console.error('Error initializing map:', error);
      this.mapLoaded = false;
    }
  }

  openInGoogleMaps() {
    const url = `https://www.google.com/maps/search/?api=1&query=${this.clinicLocation.lat},${this.clinicLocation.lng}`;
    window.open(url, '_blank');
  }

  getDirections() {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${this.clinicLocation.lat},${this.clinicLocation.lng}`;
    window.open(url, '_blank');
  }
}
