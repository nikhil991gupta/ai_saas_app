export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  address: string;
  userId: string;
  password: string;
  role: 'user' | 'admin';
  active?: boolean;
}

export interface Bill {
  billId: string;
  consumerId: string;
  billNumber: string;
  amount: number;
  dueDate: string;
  status: 'UNPAID' | 'PAID';
  paymentDate?: string;
  scheduledPaymentDate?: string | null;
}

export interface Complaint {
  complaintId: string;
  consumerId: string;
  type: string;
  category: string;
  description: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  createdDate: string;
  resolvedDate?: string;
}

export interface Announcement {
  id: string;
  message: string;
  createdAt: string;
  active: boolean;
}

export interface ChatMessage {
  messageId: string;
  complaintId: string;
  sender: 'user' | 'admin';
  content: string;
  timestamp: string;
}

export type ToastType = 'success' | 'error' | 'warning' | 'info';
