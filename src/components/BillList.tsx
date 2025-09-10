import React, { useState } from 'react';
import { FileText, Eye, Edit, Trash2, Download, CreditCard, Printer } from 'lucide-react';
import { Bill } from '../types';
import { deleteBill } from '../utils/storage';
import { generatePDF } from '../utils/pdf';
import { companyInfo } from '../data/companyInfo';
import BillEditModal from './BillEditModal';
import PaymentModal from './PaymentModal';

interface BillListProps {
  bills: Bill[];
  onBillUpdated: () => void;
}

const BillList: React.FC<BillListProps> = ({ bills, onBillUpdated }) => {
  const [editingBill, setEditingBill] = useState<Bill | null>(null);
  const [paymentBill, setPaymentBill] = useState<Bill | null>(null);

  const handleDelete = (billId: string) => {
    if (window.confirm('Are you sure you want to delete this bill?')) {
      deleteBill(billId);
      onBillUpdated();
    }
  };

  const handlePrint = (bill: Bill) => {
    generatePDF(bill, companyInfo);
  };

  const handlePrintOnly = (bill: Bill) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Print Bill - ${bill.billNumber}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
          .bill { max-width: 800px; margin: 0 auto; }
          .header { text-align: center; border-bottom: 2px solid #3B82F6; padding-bottom: 20px; margin-bottom: 20px; }
          .logo { width: 80px; height: 80px; border-radius: 50%; margin-bottom: 10px; }
          .company-name { font-size: 24px; font-weight: bold; color: #3B82F6; margin-bottom: 5px; }
          .details { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 20px 0; }
          .section { background: #f8f9fa; padding: 15px; border-radius: 8px; }
          .section h3 { color: #3B82F6; margin-bottom: 10px; }
          .amount { background: #10B981; color: white; padding: 20px; text-align: center; border-radius: 10px; margin: 20px 0; }
          .amount h2 { font-size: 28px; margin: 0; }
          @media print { body { padding: 0; } }
        </style>
      </head>
      <body onload="window.print(); window.close();">
        <div class="bill">
          <div class="header">
            <img src="${companyInfo.logo}" alt="Logo" class="logo" />
            <div class="company-name">${companyInfo.name}</div>
            <p>${companyInfo.location} | ${companyInfo.mobile}</p>
            <p>GST: ${companyInfo.gst}</p>
          </div>
          
          <div style="text-align: right; margin-bottom: 20px;">
            <h2 style="color: #3B82F6;">Bill No: ${bill.billNumber}</h2>
            <p>Date: ${new Date(bill.date).toLocaleDateString()}</p>
          </div>
          
          <div class="details">
            <div class="section">
              <h3>Customer Details</h3>
              <p><strong>Name:</strong> ${bill.customerName}</p>
              <p><strong>Mobile:</strong> ${bill.mobileNumber || 'N/A'}</p>
              <p><strong>Address:</strong> ${bill.customerAddress || 'N/A'}</p>
              <p><strong>Vehicle:</strong> ${bill.vehicleNumber || 'N/A'}</p>
            </div>
            
            <div class="section">
              <h3>Material Details</h3>
              <p><strong>Material:</strong> ${bill.material}</p>
              <p><strong>Weight:</strong> ${bill.weight} MT</p>
              <p><strong>Rate:</strong> ₹${bill.rate} per MT</p>
            </div>
          </div>
          
          <div class="amount">
            <h2>Total Amount: ₹${bill.amount.toFixed(2)}</h2>
            <p>Status: ${bill.paymentStatus.toUpperCase()}</p>
            ${bill.paidAmount > 0 ? `<p>Paid: ₹${bill.paidAmount.toFixed(2)}</p>` : ''}
          </div>
          
          <div style="text-align: center; margin-top: 30px; color: #666;">
            <p>Thank you for your business!</p>
            <p>This is a computer-generated bill.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'partial':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-red-100 text-red-800';
    }
  };

  if (bills.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-600 mb-2">No Bills Found</h3>
        <p className="text-gray-500">Create your first bill to get started.</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <FileText className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-800">Bills ({bills.length})</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Bill No
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Material
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {bills.map((bill) => (
                <tr key={bill.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{bill.billNumber}</div>
                    <div className="text-sm text-gray-500">{new Date(bill.date).toLocaleDateString()}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{bill.customerName}</div>
                    <div className="text-sm text-gray-500">{bill.vehicleNumber}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{bill.material}</div>
                    <div className="text-sm text-gray-500">{bill.weight} MT</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-gray-900">₹{bill.amount.toFixed(2)}</div>
                    {bill.paidAmount > 0 && (
                      <div className="text-sm text-green-600">Paid: ₹{bill.paidAmount.toFixed(2)}</div>
                    )}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(bill.paymentStatus)}`}>
                      {bill.paymentStatus.charAt(0).toUpperCase() + bill.paymentStatus.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handlePrintOnly(bill)}
                        className="text-indigo-600 hover:text-indigo-900 p-2 rounded-full hover:bg-indigo-50 transition-all"
                        title="Quick Print"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setEditingBill(bill)}
                        className="text-blue-600 hover:text-blue-900 p-2 rounded-full hover:bg-blue-50 transition-all"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handlePrint(bill)}
                        className="text-green-600 hover:text-green-900 p-2 rounded-full hover:bg-green-50 transition-all"
                        title="Stylish Print/Download"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setPaymentBill(bill)}
                        className="text-purple-600 hover:text-purple-900 p-2 rounded-full hover:bg-purple-50 transition-all"
                        title="Payment"
                      >
                        <CreditCard className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(bill.id)}
                        className="text-red-600 hover:text-red-900 p-2 rounded-full hover:bg-red-50 transition-all"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editingBill && (
        <BillEditModal
          bill={editingBill}
          onClose={() => setEditingBill(null)}
          onSave={onBillUpdated}
        />
      )}

      {paymentBill && (
        <PaymentModal
          bill={paymentBill}
          onClose={() => setPaymentBill(null)}
          onPaymentAdded={onBillUpdated}
        />
      )}
    </>
  );
};

export default BillList;