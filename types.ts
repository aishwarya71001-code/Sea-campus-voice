export enum ComplaintStatus {
  PENDING = 'Pending',
  IN_PROGRESS = 'In Progress',
  RESOLVED = 'Resolved',
  REJECTED = 'Rejected'
}

export enum ComplaintType {
  COMPLAINT = 'Complaint',
  SUGGESTION = 'Suggestion'
}

export enum Category {
  ACADEMICS = 'Academics',
  FACILITIES = 'Facilities',
  HOSTEL = 'Hostel',
  CANTEEN = 'Canteen',
  TRANSPORT = 'Transport',
  ADMINISTRATION = 'Administration',
  OTHER = 'Other'
}

export interface AIAnalysis {
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  priorityScore: number; // 1-5
  summary: string;
  suggestedAction?: string;
}

export interface Complaint {
  id: string;
  title: string;
  description: string;
  type: ComplaintType;
  category: Category;
  status: ComplaintStatus;
  createdAt: number;
  studentName?: string; // Optional for anonymity
  aiAnalysis?: AIAnalysis;
}

export type ViewState = 'landing' | 'submit' | 'track' | 'admin';
