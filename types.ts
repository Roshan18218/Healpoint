export enum UserRole {
  DOCTOR = 'DOCTOR',
  PATIENT = 'PATIENT',
  NONE = 'NONE'
}

export interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
}

export interface Prescription {
  id: string;
  patientId: string;
  date: string;
  medicines: Medicine[];
  instructions: string;
  doctorName: string;
}

export interface Report {
  id: string;
  patientId: string;
  title: string;
  date: string;
  type: string;
  fileName?: string;
  fileSize?: string;
  notes?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  contact: string;
  bloodType: string;
  history: string;
  notes: string; // Doctor's private notes
  cycleData?: {
    lastPeriodStart: string;
    cycleLength: number;
  };
}

export interface Reminder {
  id: string;
  text: string;
  time: string;
  active: boolean;
}
