export interface Company {
  id?: number;
  companyName: string;
  address: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  email: string;
  phone?: string;
  taxId?: string;
  registrationNumber?: string;
  logoUrl?: string;
  invoicePrefix?: string;
}

export interface CompanyFormData extends Omit<Company, 'id'> {}
