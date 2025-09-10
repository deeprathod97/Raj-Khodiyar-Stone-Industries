import React, { useState } from 'react';
import { Plus, Calculator } from 'lucide-react';
import { Bill } from '../types';
import { companyInfo } from '../data/companyInfo';
import { saveBill, generateBillNumber } from '../utils/storage';

interface BillFormProps {
  onBillCreated: () => void;
}

const BillForm: React.FC<BillFormProps> = ({ onBillCreated }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    customerAddress: '',
    mobileNumber: '',
    vehicleNumber: '',
    material: '',
    weight: '',
    rate: ''
  });

  const [calculatedAmount, setCalculatedAmount] = useState(0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (name === 'weight' || name === 'rate') {
      const weight = name === 'weight' ? parseFloat(value) : parseFloat(formData.weight);
      const rate = name === 'rate' ? parseFloat(value) : parseFloat(formData.rate);
      
      if (!isNaN(weight) && !isNaN(rate)) {
        setCalculatedAmount(weight * rate);
      } else {
        setCalculatedAmount(0);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.customerName || !formData.material || !formData.weight || !formData.rate) {
      alert('Please fill in all required fields');
      return;
    }

    const bill: Bill = {
      id: Date.now().toString(),
      billNumber: generateBillNumber(),
      customerName: formData.customerName,
      customerAddress: formData.customerAddress,
      mobileNumber: formData.mobileNumber,
      vehicleNumber: formData.vehicleNumber,
      material: formData.material,
      weight: parseFloat(formData.weight),
      rate: parseFloat(formData.rate),
      amount: calculatedAmount,
      date: new Date().toISOString(),
      paymentStatus: 'pending',
      paidAmount: 0
    };

    saveBill(bill);
    
    // Reset form
    setFormData({
      customerName: '',
      customerAddress: '',
      mobileNumber: '',
      vehicleNumber: '',
      material: '',
      weight: '',
      rate: ''
    });
    setCalculatedAmount(0);
    
    onBillCreated();
    alert('Bill created successfully!');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <Plus className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">Create New Bill</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Customer Name *
            </label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Enter customer name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Mobile Number
            </label>
            <input
              type="tel"
              name="mobileNumber"
              value={formData.mobileNumber}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Enter mobile number"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Customer Address
          </label>
          <textarea
            name="customerAddress"
            value={formData.customerAddress}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Enter customer address"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Vehicle Number
            </label>
            <input
              type="text"
              name="vehicleNumber"
              value={formData.vehicleNumber}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Enter vehicle number"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Material *
            </label>
            <select
              name="material"
              value={formData.material}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            >
              <option value="">Select Material</option>
              {companyInfo.materials.map((material) => (
                <option key={material} value={material}>
                  {material}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Weight (MT) *
            </label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleInputChange}
              step="0.01"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Enter weight"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Rate (₹ per MT) *
            </label>
            <input
              type="number"
              name="rate"
              value={formData.rate}
              onChange={handleInputChange}
              step="0.01"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Enter rate"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Total Amount
            </label>
            <div className="flex items-center space-x-2">
              <Calculator className="w-5 h-5 text-green-600" />
              <span className="text-2xl font-bold text-green-600">
                ₹{calculatedAmount.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          Create Bill
        </button>
      </form>
    </div>
  );
};

export default BillForm;