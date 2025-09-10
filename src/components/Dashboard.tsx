import React from 'react';
import { TrendingUp, DollarSign, FileText, Clock, Users, Calendar, TrendingDown, Activity } from 'lucide-react';
import { Bill } from '../types';

interface DashboardProps {
  bills: Bill[];
}

const Dashboard: React.FC<DashboardProps> = ({ bills }) => {
  // Load plant material slips for dashboard stats
  const getPlantMaterialSlips = () => {
    const savedSlips = localStorage.getItem('plant_material_slips');
    return savedSlips ? JSON.parse(savedSlips) : [];
  };
  
  const plantSlips = getPlantMaterialSlips();
  const plantTotalAmount = plantSlips.reduce((sum: number, slip: any) => sum + slip.amount, 0);
  const plantTotalWeight = plantSlips.reduce((sum: number, slip: any) => sum + slip.weight, 0);
  
  const totalBills = bills.length;
  const totalAmount = bills.reduce((sum, bill) => sum + bill.amount, 0);
  const totalPaid = bills.reduce((sum, bill) => sum + bill.paidAmount, 0);
  const totalPending = totalAmount - totalPaid;
  
  const paidBills = bills.filter(bill => bill.paymentStatus === 'paid').length;
  const partialBills = bills.filter(bill => bill.paymentStatus === 'partial').length;
  const pendingBills = bills.filter(bill => bill.paymentStatus === 'pending').length;
  
  // Additional statistics
  const todaysBills = bills.filter(bill => {
    const today = new Date().toDateString();
    return new Date(bill.date).toDateString() === today;
  }).length;
  
  const thisWeeksBills = bills.filter(bill => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return new Date(bill.date) >= weekAgo;
  }).length;
  
  const averageBillAmount = totalBills > 0 ? totalAmount / totalBills : 0;
  const collectionRate = totalAmount > 0 ? (totalPaid / totalAmount) * 100 : 0;

  const stats = [
    {
      title: 'Total Bills',
      value: totalBills,
      icon: FileText,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Total Amount',
      value: `₹${totalAmount.toFixed(2)}`,
      icon: TrendingUp,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      title: 'Paid Amount',
      value: `₹${totalPaid.toFixed(2)}`,
      icon: DollarSign,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Pending Amount',
      value: `₹${totalPending.toFixed(2)}`,
      icon: Clock,
      color: 'bg-red-500',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600'
    },
    {
      title: 'Plant Material Slips',
      value: plantSlips.length,
      icon: Activity,
      color: 'bg-indigo-500',
      bgColor: 'bg-indigo-50',
      textColor: 'text-indigo-600'
    },
    {
      title: 'Plant Material Sales',
      value: `₹${plantTotalAmount.toFixed(0)}`,
      icon: TrendingUp,
      color: 'bg-emerald-500',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600'
    },
    {
      title: 'Today\'s Bills',
      value: todaysBills,
      icon: Calendar,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600'
    },
    {
      title: 'Collection Rate',
      value: `${collectionRate.toFixed(1)}%`,
      icon: TrendingDown,
      color: 'bg-violet-500',
      bgColor: 'bg-violet-50',
      textColor: 'text-violet-600'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Enhanced Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div
              key={index}
              className={`${stat.bgColor} rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 border border-opacity-20 ${stat.textColor.replace('text-', 'border-')}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-medium ${stat.textColor} opacity-70`}>
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.textColor} mt-2`}>
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg shadow-md`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
              </div>
              {/* Progress indicator for some stats */}
              {(stat.title.includes('Amount') || stat.title.includes('Rate')) && (
                <div className="mt-4">
                  <div className="w-full bg-white bg-opacity-50 rounded-full h-2">
                    <div
                      className={`${stat.color} h-2 rounded-full transition-all duration-500`}
                      style={{
                        width: stat.title.includes('Rate') 
                          ? `${Math.min(collectionRate, 100)}%`
                          : `${Math.min((totalPaid / Math.max(totalAmount, 1)) * 100, 100)}%`
                      }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Enhanced Charts and Analytics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Payment Status Distribution */}
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Payment Status Distribution</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Paid Bills</span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${totalBills > 0 ? (paidBills / totalBills) * 100 : 0}%` }}
                  ></div>
                </div>
                <span className="text-sm font-semibold text-gray-700">{paidBills}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Partial Payments</span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${totalBills > 0 ? (partialBills / totalBills) * 100 : 0}%` }}
                  ></div>
                </div>
                <span className="text-sm font-semibold text-gray-700">{partialBills}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Pending Bills</span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-red-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${totalBills > 0 ? (pendingBills / totalBills) * 100 : 0}%` }}
                  ></div>
                </div>
                <span className="text-sm font-semibold text-gray-700">{pendingBills}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Bills */}
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Bills</h3>
          <div className="space-y-3">
            {bills.slice(0, 5).map((bill) => (
              <div key={bill.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                <div>
                  <p className="font-semibold text-gray-800">{bill.billNumber}</p>
                  <p className="text-sm text-gray-600">{bill.customerName}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-800">₹{bill.amount.toFixed(2)}</p>
                  <p className={`text-sm ${
                    bill.paymentStatus === 'paid' ? 'text-green-600' :
                    bill.paymentStatus === 'partial' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {bill.paymentStatus}
                  </p>
                </div>
              </div>
            ))}
            {bills.length === 0 && (
              <p className="text-gray-500 text-center py-4">No bills created yet</p>
            )}
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Insights</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-500 p-2 rounded-full">
                  <Users className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700">Unique Customers</span>
              </div>
              <span className="font-bold text-blue-600">
                {new Set(bills.map(bill => bill.customerName)).size}
              </span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-green-500 p-2 rounded-full">
                  <TrendingUp className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700">Materials Sold</span>
              </div>
              <span className="font-bold text-green-600">
                {new Set(bills.map(bill => bill.material)).size}
              </span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-violet-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-purple-500 p-2 rounded-full">
                  <Activity className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700">Plant Material Weight</span>
              </div>
              <span className="font-bold text-purple-600">
                {plantTotalWeight.toFixed(1)} MT
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;