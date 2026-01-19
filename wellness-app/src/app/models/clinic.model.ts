export interface Clinic {
  id: string;
  name: string;
  type: 'physical' | 'mental' | 'both';
  email: string;
  phone: string;
  address: string;
  pinCodes: string[];
  city: string;
  state: string;
  location: {
    lat: number;
    lng: number;
  };
  services: string[];
  availableTimings: string;
}

export interface PinCodeMapping {
  pinCode: string;
  clinicId: string;
  city: string;
  state: string;
}
