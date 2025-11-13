import axios from 'axios';
import type { Invoice } from '../types/invoice';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

// Temporary user ID - will be replaced with Telegram WebApp SDK integration
const TEMP_USER_ID = '123456789';

const getHeaders = () => ({
  'X-Telegram-User-Id': TEMP_USER_ID,
  'Content-Type': 'application/json',
});

export const invoiceService = {
  // Get all invoices
  async getAllInvoices(): Promise<Invoice[]> {
    const response = await axios.get(`${API_URL}/invoices`, {
      headers: getHeaders(),
    });
    return response.data;
  },

  // Get single invoice by ID
  async getInvoice(id: number): Promise<Invoice> {
    const response = await axios.get(`${API_URL}/invoices/${id}`, {
      headers: getHeaders(),
    });
    return response.data;
  },

  // Create new invoice
  async createInvoice(invoice: Invoice): Promise<Invoice> {
    const response = await axios.post(`${API_URL}/invoices`, invoice, {
      headers: getHeaders(),
    });
    return response.data;
  },

  // Update existing invoice
  async updateInvoice(id: number, invoice: Invoice): Promise<Invoice> {
    const response = await axios.put(`${API_URL}/invoices/${id}`, invoice, {
      headers: getHeaders(),
    });
    return response.data;
  },

  // Delete invoice
  async deleteInvoice(id: number): Promise<void> {
    await axios.delete(`${API_URL}/invoices/${id}`, {
      headers: getHeaders(),
    });
  },
};
