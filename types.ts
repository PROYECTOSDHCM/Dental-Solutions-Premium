
export interface ServiceCardProps {
  title: string;
  description: string;
}

export interface FormData {
  consultation: string;
  name: string;
  email: string;
}

export type LeadCategory = 'URGENCY' | 'HIGH_VALUE' | 'ROUTINE';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface AppointmentSlot {
  id: string;
  time: string;
  available: boolean;
}
