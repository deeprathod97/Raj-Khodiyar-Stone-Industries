import React from 'react';
import { MapPin, Phone, Mail, FileText, Users } from 'lucide-react';
import { companyInfo } from '../data/companyInfo';

const CompanyInfo: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-8">
        <div className="flex-shrink-0">
          <img
            src={companyInfo.logo}
            alt="Company Logo"
            className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-blue-100"
          />
        </div>
        
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{companyInfo.name}</h1>
          
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center justify-center lg:justify-start space-x-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              <span className="text-gray-700">{companyInfo.location}</span>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start space-x-2">
              <Phone className="w-5 h-5 text-green-600" />
              <a href={`tel:${companyInfo.mobile}`} className="text-gray-700 hover:text-green-600 transition-colors">
                {companyInfo.mobile}
              </a>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start space-x-2">
              <Mail className="w-5 h-5 text-red-600" />
              <a href={`mailto:${companyInfo.email}`} className="text-gray-700 hover:text-red-600 transition-colors">
                {companyInfo.email}
              </a>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start space-x-2">
              <FileText className="w-5 h-5 text-purple-600" />
              <span className="text-gray-700">GST: {companyInfo.gst}</span>
            </div>
          </div>
          
          <div className="mb-4">
            <div className="flex items-center justify-center lg:justify-start space-x-2 mb-2">
              <Users className="w-5 h-5 text-indigo-600" />
              <span className="font-semibold text-gray-800">Owners:</span>
            </div>
            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
              {companyInfo.owners.map((owner, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 rounded-full text-sm font-medium"
                >
                  {owner}
                </span>
              ))}
            </div>
          </div>
          
          <div className="text-sm text-gray-600 space-y-1">
            <p><span className="font-semibold">Survey No:</span> {companyInfo.surveyNumber}</p>
            <p><span className="font-semibold">Block No:</span> {companyInfo.blockNumber}</p>
            <p><span className="font-semibold">SSP No:</span> {companyInfo.sspNumber}</p>
            <p><span className="font-semibold">Lease Holder:</span> {companyInfo.leaseHolder}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyInfo;