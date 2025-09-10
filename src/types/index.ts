export interface Bill {
  id: string;
  billNumber: string;
  customerName: string;
  customerAddress: string;
  mobileNumber: string;
  vehicleNumber: string;
  material: string;
  weight: number;
  rate: number;
  amount: number;
  date: string;
  paymentStatus: 'pending' | 'partial' | 'paid';
  paidAmount: number;
}

export interface CompanyInfo {
  name: string;
  logo: string;
  owners: string[];
  location: string;
  mobile: string;
  gst: string;
  email: string;
  materials: string[];
  surveyNumber: string;
  blockNumber: string;
  leaseHolder: string;
  sspNumber: string;
}

export interface Payment {
  id: string;
  billId: string;
  amount: number;
  date: string;
  method: 'cash' | 'online' | 'cheque';
  reference?: string;
}