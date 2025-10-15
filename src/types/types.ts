// src/types/types.ts
export type RootStackParamList = {
  SignUp: undefined;
  Login: undefined; // Add this line
  Main: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Candidates: undefined;
  Search: undefined;
  Jobs: undefined;
  Messages: undefined;
};

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  rating: number;
  experience: number;
  location: string;
  verified: boolean;
  image?: string;
}

export interface Applicant {
  id: string;
  name: string;
  rating: number;
  experience: number;
  role: string;
  image?: string;
}

export interface Message {
  id: string;
  title: string;
  sender: string;
  preview: string;
  image?: string;
  unread: boolean;
}

export interface DashboardStats {
  activeJobs: number;
  hiredDoctors: number;
}