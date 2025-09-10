import { Bill, Payment } from '../types';

const BILLS_KEY = 'rksi_bills';
const PAYMENTS_KEY = 'rksi_payments';
const COUNTER_KEY = 'rksi_bill_counter';

export const saveBill = (bill: Bill): void => {
  const bills = getBills();
  bills.push(bill);
  localStorage.setItem(BILLS_KEY, JSON.stringify(bills));
};

export const getBills = (): Bill[] => {
  const bills = localStorage.getItem(BILLS_KEY);
  return bills ? JSON.parse(bills) : [];
};

export const updateBill = (updatedBill: Bill): void => {
  const bills = getBills();
  const index = bills.findIndex(bill => bill.id === updatedBill.id);
  if (index !== -1) {
    bills[index] = updatedBill;
    localStorage.setItem(BILLS_KEY, JSON.stringify(bills));
  }
};

export const deleteBill = (billId: string): void => {
  const bills = getBills().filter(bill => bill.id !== billId);
  localStorage.setItem(BILLS_KEY, JSON.stringify(bills));
};

export const generateBillNumber = (): string => {
  let counter = parseInt(localStorage.getItem(COUNTER_KEY) || '0');
  counter += 1;
  localStorage.setItem(COUNTER_KEY, counter.toString());
  return `RKSI${counter.toString().padStart(3, '0')}`;
};

export const savePayment = (payment: Payment): void => {
  const payments = getPayments();
  payments.push(payment);
  localStorage.setItem(PAYMENTS_KEY, JSON.stringify(payments));
};

export const getPayments = (): Payment[] => {
  const payments = localStorage.getItem(PAYMENTS_KEY);
  return payments ? JSON.parse(payments) : [];
};

export const getPaymentsByBillId = (billId: string): Payment[] => {
  return getPayments().filter(payment => payment.billId === billId);
};