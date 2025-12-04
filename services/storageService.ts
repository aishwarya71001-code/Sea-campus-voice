import { Complaint, ComplaintStatus, ComplaintType, Category } from "../types";

const STORAGE_KEY = 'campus_voice_complaints';

// Seed data to make the app look alive initially
const SEED_DATA: Complaint[] = [
  {
    id: '1',
    title: 'Projector not working in Room 304',
    description: 'The projector in the main CS lab keeps flickering and turning off. It is disrupting lectures.',
    type: ComplaintType.COMPLAINT,
    category: Category.FACILITIES,
    status: ComplaintStatus.PENDING,
    createdAt: Date.now() - 86400000 * 2, // 2 days ago
    aiAnalysis: {
      sentiment: 'Negative',
      priorityScore: 3,
      summary: 'Faulty projector in CS lab impacting lectures.',
      suggestedAction: 'Assign IT technician to check cables and bulb.'
    }
  },
  {
    id: '2',
    title: 'More vegan options in Canteen',
    description: 'It would be great if the canteen could serve more plant-based meals for lunch.',
    type: ComplaintType.SUGGESTION,
    category: Category.CANTEEN,
    status: ComplaintStatus.RESOLVED,
    createdAt: Date.now() - 86400000 * 5, // 5 days ago
    aiAnalysis: {
      sentiment: 'Positive',
      priorityScore: 1,
      summary: 'Request for more vegan meal options in the canteen.',
      suggestedAction: 'Discuss menu changes with catering vendor.'
    }
  },
  {
    id: '3',
    title: 'Bus Route 5 is always late',
    description: 'The bus coming from the north side is consistently 20 minutes late, making us miss the first period.',
    type: ComplaintType.COMPLAINT,
    category: Category.TRANSPORT,
    status: ComplaintStatus.IN_PROGRESS,
    createdAt: Date.now() - 3600000 * 4, // 4 hours ago
    aiAnalysis: {
      sentiment: 'Negative',
      priorityScore: 4,
      summary: 'Chronic delays on Bus Route 5 causing missed classes.',
      suggestedAction: 'Contact transport agency and review driver logs.'
    }
  }
];

export const getComplaints = (): Complaint[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA));
    return SEED_DATA;
  }
  return JSON.parse(stored);
};

export const addComplaint = (complaint: Complaint): void => {
  const complaints = getComplaints();
  const newComplaints = [complaint, ...complaints];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newComplaints));
};

export const updateComplaintStatus = (id: string, status: ComplaintStatus): void => {
  const complaints = getComplaints();
  const updated = complaints.map(c => c.id === id ? { ...c, status } : c);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const deleteComplaint = (id: string): void => {
  const complaints = getComplaints();
  const updated = complaints.filter(c => c.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};
