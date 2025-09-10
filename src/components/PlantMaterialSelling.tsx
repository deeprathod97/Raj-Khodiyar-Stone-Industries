import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Download, Printer, Package, Weight, IndianRupee } from 'lucide-react';

interface MaterialSlip {
  id: string;
  slipNumber: string;
  billNumber: string;
  material: string;
  weight: number;
  rate: number;
  totalAmount: number;
  date: string;
}

const MATERIALS = [
  'Dust',
  'M-Sand',
  '4mm',
  '6mm', 
  '10mm',
  '20mm',
  '25mm',
  '40mm',
  '50mm',
  '60mm',
  '80mm',
  '90mm',
  '150mm',
  'GSB mm',
  'Wmm'
];

export default function PlantMaterialSelling() {
  const [slips, setSlips] = useState<MaterialSlip[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingSlip, setEditingSlip] = useState<MaterialSlip | null>(null);
  const [formData, setFormData] = useState({
    material: '',
    weight: '',
    rate: ''
  });

  useEffect(() => {
    const savedSlips = localStorage.getItem('materialSlips');
    if (savedSlips) {
      setSlips(JSON.parse(savedSlips));
    }
  }, []);

  const saveToStorage = (updatedSlips: MaterialSlip[]) => {
    localStorage.setItem('materialSlips', JSON.stringify(updatedSlips));
    setSlips(updatedSlips);
  };

  const generateSlipNumber = () => {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `SLP${year}${month}${day}${random}`;
  };

  const generateBillNumber = () => {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `BILL${year}${month}${random}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const weight = parseFloat(formData.weight);
    const rate = parseFloat(formData.rate);
    const totalAmount = weight * rate;

    if (editingSlip) {
      const updatedSlips = slips.map(slip =>
        slip.id === editingSlip.id
          ? {
              ...slip,
              material: formData.material,
              weight,
              rate,
              totalAmount
            }
          : slip
      );
      saveToStorage(updatedSlips);
      setEditingSlip(null);
    } else {
      const newSlip: MaterialSlip = {
        id: Date.now().toString(),
        slipNumber: generateSlipNumber(),
        billNumber: generateBillNumber(),
        material: formData.material,
        weight,
        rate,
        totalAmount,
        date: new Date().toISOString().split('T')[0]
      };
      saveToStorage([...slips, newSlip]);
    }

    setFormData({ material: '', weight: '', rate: '' });
    setShowForm(false);
  };

  const handleEdit = (slip: MaterialSlip) => {
    setEditingSlip(slip);
    setFormData({
      material: slip.material,
      weight: slip.weight.toString(),
      rate: slip.rate.toString()
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this slip? ')) {
      const updatedSlips = slips.filter(slip => slip.id !== id);
      saveToStorage(updatedSlips);
    }
  };

  const handlePrint = (slip: MaterialSlip) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Material Slip - ${slip.slipNumber}</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
              .slip-info { display: flex; justify-content: space-between; margin-bottom: 20px; }
              .material-details { border: 1px solid #ddd; padding: 15px; margin-bottom: 20px; }
              .total { font-size: 18px; font-weight: bold; text-align: right; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>Raj Khodiyar Stone Industries</h1>
              <p>Material Sale Slip</p>
            </div>
            <div class="slip-info">
              <div>
                <strong>Slip Number:</strong> ${slip.slipNumber}<br>
                <strong>Bill Number:</strong> ${slip.billNumber}<br>
                <strong>Date:</strong> ${slip.date}
              </div>
            </div>
            <div class="material-details">
              <h3>Material Details</h3>
              <p><strong>Material Type:</strong> ${slip.material}</p>
              <p><strong>Weight:</strong> ${slip.weight} Ton</p>
              <p><strong>Rate:</strong> ₹${slip.rate} per Ton</p>
            </div>
            <div class="total">
              <p>Total Amount: ₹${slip.totalAmount.toFixed(2)}</p>
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const handleDownload = () => {
    const dataStr = JSON.stringify(slips, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'material-slips.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const totalSlips = slips.length;
  const totalAmount = slips.reduce((sum, slip) => sum + slip.totalAmount, 0);
  const totalWeight = slips.reduce((sum, slip) => sum + slip.weight, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Plant Material Selling</h1>
          
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download 
          </button>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Slip 
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center gap-3">
            <Package className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-sm text-gray-600">Total Slips </p>
              <p className="text-2xl font-bold text-gray-900">{totalSlips}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center gap-3">
            <Weight className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-sm text-gray-600">Total Weight </p>
              <p className="text-2xl font-bold text-gray-900">{totalWeight.toFixed(2)} Ton</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center gap-3">
            <IndianRupee className="w-8 h-8 text-purple-600" />
            <div>
              <p className="text-sm text-gray-600">Total Amount </p>
              <p className="text-2xl font-bold text-gray-900">₹{totalAmount.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">
              {editingSlip ? 'Edit Slip ' : 'New Material Slip '}
            </h2>
            
            {/* Slip Number Display */}
            <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-600 mb-1">Slip Number </p>
              <p className="font-mono text-lg font-bold text-blue-800">
                {editingSlip ? editingSlip.slipNumber : 'Auto Generated'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Material Type *
                </label>
                <select
                  value={formData.material}
                  onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Material </option>
                  {MATERIALS.map(material => (
                    <option key={material} value={material}>{material}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Weight (Ton)  *
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Rate per Ton (₹)  *
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.rate}
                  onChange={(e) => setFormData({ ...formData, rate: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              {formData.weight && formData.rate && (
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm text-green-600">Total Amount </p>
                  <p className="text-xl font-bold text-green-800">
                    ₹{(parseFloat(formData.weight) * parseFloat(formData.rate)).toFixed(2)}
                  </p>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingSlip ? 'Update ' : 'Create Slip '}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingSlip(null);
                    setFormData({ material: '', weight: '', rate: '' });
                  }}
                  className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancel 
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Slips Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Slip Number 
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Material 
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Weight
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rate 
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount 
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date 
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions 
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {slips.map((slip) => (
                <tr key={slip.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {slip.slipNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {slip.material}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {slip.weight} Ton
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ₹{slip.rate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ₹{slip.totalAmount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {slip.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handlePrint(slip)}
                        className="text-blue-600 hover:text-blue-900"
                        title="Print Slip"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleEdit(slip)}
                        className="text-indigo-600 hover:text-indigo-900"
                        title="Edit Slip"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(slip.id)}
                        className="text-red-600 hover:text-red-900"
                        title="Delete Slip"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {slips.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No material slips found. Create your first slip! 
            </div>
          )}
        </div>
      </div>
    </div>
  );
}