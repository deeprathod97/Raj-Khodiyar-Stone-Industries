import React, { useState } from 'react';
import { X, CreditCard, Download, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Bill, Payment } from '../types';
import { generatePaymentSlip } from '../utils/pdf';
import { companyInfo } from '../data/companyInfo';
import { updateBill, savePayment, getPaymentsByBillId } from '../utils/storage';

interface PaymentModalProps {
  bill: Bill;
  onClose: () => void;
  onPaymentAdded: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ bill, onClose, onPaymentAdded }) => {
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'online' | 'cheque'>('cash');
  const [reference, setReference] = useState('');

  const payments = getPaymentsByBillId(bill.id);
  const remainingAmount = bill.amount - bill.paidAmount;

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const amount = parseFloat(paymentAmount);
    if (amount <= 0 || amount > remainingAmount) {
      alert(`Please enter a valid amount between ₹0.01 and ₹${remainingAmount.toFixed(2)}`);
      return;
    }

    const payment: Payment = {
      id: Date.now().toString(),
      billId: bill.id,
      amount,
      date: new Date().toISOString(),
      method: paymentMethod,
      reference: reference || undefined
    };

    savePayment(payment);

    const newPaidAmount = bill.paidAmount + amount;
    const newStatus = newPaidAmount >= bill.amount ? 'paid' : 'partial';

    const updatedBill: Bill = {
      ...bill,
      paidAmount: newPaidAmount,
      paymentStatus: newStatus
    };

    updateBill(updatedBill);
    onPaymentAdded();
    onClose();
    alert('Payment added successfully!');
  };

  const generatePaymentSlip = (payment: Payment) => {
    generatePaymentSlip(bill, payment, companyInfo);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto transform transition-all duration-300 scale-100">
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 flex items-center space-x-2">
              <CreditCard className="w-6 h-6 text-blue-600" />
              <span>Payment - {bill.billNumber}</span>
            </h2>
            <p className="text-gray-600">{bill.customerName}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-all duration-200 hover:scale-110"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Enhanced Payment Status Card */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl mb-6 border border-blue-200">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 flex items-center space-x-1">
                  <span>Bill Amount</span>
                </p>
                <p className="text-2xl font-bold text-gray-800">₹{bill.amount.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 flex items-center space-x-1">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Paid Amount</span>
                </p>
                <p className="text-2xl font-bold text-green-600">₹{bill.paidAmount.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 flex items-center space-x-1">
                  <Clock className="w-4 h-4 text-red-500" />
                  <span>Remaining Amount</span>
                </p>
                <p className="text-2xl font-bold text-red-600">₹{remainingAmount.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 flex items-center space-x-1">
                  <AlertCircle className="w-4 h-4" />
                  <span>Status</span>
                </p>
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    bill.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                    bill.paymentStatus === 'partial' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {bill.paymentStatus.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Payment Progress</span>
                <span>{((bill.paidAmount / bill.amount) * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((bill.paidAmount / bill.amount) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>

          {remainingAmount > 0 && (
            <form onSubmit={handlePaymentSubmit} className="space-y-6 mb-6 bg-gray-50 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
                <CreditCard className="w-5 h-5 text-blue-600" />
                <span>Add New Payment</span>
              </h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Payment Amount *
                  </label>
                  <input
                    type="number"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    max={remainingAmount}
                    step="0.01"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter amount"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Payment Method *
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as 'cash' | 'online' | 'cheque')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="cash">Cash</option>
                    <option value="online">Online</option>
                    <option value="cheque">Cheque</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Reference (Optional)
                </label>
                <input
                  type="text"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Transaction ID, Cheque No, etc."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold py-4 px-6 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg"
              >
                <CreditCard className="w-5 h-5" />
                <span>Add Payment</span>
              </button>
            </form>
          )}

          {payments.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>Payment History</span>
              </h3>
              <div className="space-y-3">
                {payments.map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200 hover:shadow-md transition-all duration-200">
                    <div>
                      <p className="font-bold text-green-700 text-lg">₹{payment.amount.toFixed(2)}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(payment.date).toLocaleDateString()} • {payment.method.toUpperCase()}
                      </p>
                      {payment.reference && (
                        <p className="text-sm text-gray-500">Ref: {payment.reference}</p>
                      )}
                    </div>
                    <button
                      onClick={() => generatePaymentSlip(payment)}
                      className="p-3 text-blue-600 hover:bg-blue-100 rounded-full transition-all duration-200 hover:scale-110 shadow-md"
                      title="Download Slip"
                    >
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;