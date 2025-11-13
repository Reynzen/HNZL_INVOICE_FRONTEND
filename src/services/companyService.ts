import axios from 'axios';
import type { Company } from '../types/company';
import { API_BASE_URL } from '../config/api';

// For development/testing, you can hardcode a telegram user ID
// In production, this should come from Telegram WebApp SDK
const getTelegramUserId = (): number => {
  // For now, return a test ID. Later integrate with Telegram WebApp
  return 123456789;
};

export const companyService = {
  /**
   * Get company details for the current user
   */
  async getCompany(): Promise<Company | null> {
    try {
      const response = await axios.get<Company>(`${API_BASE_URL}/company`, {
        headers: {
          'X-Telegram-User-Id': getTelegramUserId(),
        },
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  },

  /**
   * Create or update company details
   */
  async createOrUpdateCompany(company: Omit<Company, 'id'>): Promise<Company> {
    const response = await axios.post<Company>(
      `${API_BASE_URL}/company`,
      company,
      {
        headers: {
          'X-Telegram-User-Id': getTelegramUserId(),
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data;
  },

  /**
   * Check if company exists for current user
   */
  async checkCompanyExists(): Promise<boolean> {
    const response = await axios.get<boolean>(`${API_BASE_URL}/company/exists`, {
      headers: {
        'X-Telegram-User-Id': getTelegramUserId(),
      },
    });
    return response.data;
  },
};
