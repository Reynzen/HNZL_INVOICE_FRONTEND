export enum InvoiceStatus {
  DRAFT = 'DRAFT',
  SENT = 'SENT',
  PAID = 'PAID',
  OVERDUE = 'OVERDUE',
  CANCELLED = 'CANCELLED'
}

export interface InvoiceItem {
  id?: number;
  description: string;
  quantity: number;
  unitPrice: number;
  total?: number;
}

export interface Invoice {
  id?: number;
  invoiceNumber?: string;

  // Client information
  clientName: string;
  clientEmail: string;
  clientAddress: string;
  clientCity?: string;
  clientState?: string;
  clientZipCode?: string;
  clientCountry?: string;

  // Dates
  invoiceDate: string; // ISO date string
  dueDate: string; // ISO date string

  // Items
  items: InvoiceItem[];

  // Financial
  subtotal?: number;
  taxRate?: number;
  taxAmount?: number;
  discount?: number;
  total?: number;

  // Additional
  notes?: string;
  status?: InvoiceStatus;
  pdfPath?: string;

  // Timestamps
  createdAt?: string;
  updatedAt?: string;
}
