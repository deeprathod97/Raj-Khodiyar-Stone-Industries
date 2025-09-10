import { Bill, CompanyInfo } from '../types';

export const generatePaymentSlip = (bill: Bill, payment: any, companyInfo: CompanyInfo): void => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Payment Slip - ${bill.billNumber}</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Arial', sans-serif;
          background: #f0f2f5;
          padding: 20px;
          color: #333;
        }
        
        .slip-container {
          background: white;
          max-width: 600px;
          margin: 0 auto;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
          border: 3px solid #10B981;
        }
        
        .slip-header {
          background: linear-gradient(135deg, #10B981, #059669);
          color: white;
          padding: 25px;
          text-align: center;
          position: relative;
        }
        
        .slip-header::before {
          content: '💰';
          position: absolute;
          top: -10px;
          right: -10px;
          font-size: 80px;
          opacity: 0.1;
        }
        
        .slip-header h1 {
          font-size: 24px;
          margin-bottom: 5px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        
        .slip-header h2 {
          font-size: 28px;
          margin: 10px 0;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        
        .slip-header p {
          opacity: 0.9;
          font-size: 14px;
        }
        
        .slip-content {
          padding: 30px;
        }
        
        .company-info {
          text-align: center;
          margin-bottom: 25px;
          padding: 15px;
          background: linear-gradient(135deg, #f8f9fa, #e9ecef);
          border-radius: 10px;
          border-left: 5px solid #10B981;
        }
        
        .company-info img {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          margin-bottom: 10px;
          border: 3px solid #10B981;
        }
        
        .company-info h3 {
          color: #10B981;
          margin-bottom: 5px;
          font-size: 18px;
        }
        
        .company-info p {
          color: #666;
          font-size: 12px;
          margin: 2px 0;
        }
        
        .slip-details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 25px;
        }
        
        .detail-section {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 10px;
          border-left: 4px solid #10B981;
        }
        
        .detail-section h4 {
          color: #10B981;
          margin-bottom: 15px;
          font-size: 16px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .detail-item {
          display: flex;
          justify-content: space-between;
          padding: 8px 0;
          border-bottom: 1px dotted #ddd;
        }
        
        .detail-item:last-child {
          border-bottom: none;
        }
        
        .detail-label {
          font-weight: bold;
          color: #555;
        }
        
        .detail-value {
          color: #333;
          font-weight: 500;
        }
        
        .amount-highlight {
          background: linear-gradient(135deg, #10B981, #059669);
          color: white;
          padding: 20px;
          border-radius: 15px;
          text-align: center;
          margin: 25px 0;
          position: relative;
          overflow: hidden;
        }
        
        .amount-highlight::before {
          content: '✓';
          position: absolute;
          top: -15px;
          left: -15px;
          font-size: 100px;
          opacity: 0.1;
          font-weight: bold;
        }
        
        .amount-highlight h3 {
          font-size: 28px;
          margin-bottom: 10px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        
        .amount-highlight p {
          font-size: 16px;
          opacity: 0.9;
        }
        
        .payment-method {
          display: inline-block;
          background: rgba(255,255,255,0.2);
          padding: 8px 15px;
          border-radius: 20px;
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-top: 10px;
        }
        
        .slip-footer {
          background: #f8f9fa;
          padding: 20px;
          text-align: center;
          border-top: 3px solid #10B981;
          color: #666;
        }
        
        .slip-footer h4 {
          color: #10B981;
          margin-bottom: 10px;
        }
        
        .slip-footer p {
          margin: 5px 0;
          font-size: 14px;
        }
        
        .decorative-line {
          height: 3px;
          background: linear-gradient(90deg, #10B981, #3B82F6, #F97316);
          margin: 15px 0;
          border-radius: 2px;
        }
        
        @media print {
          body {
            background: white;
            padding: 0;
          }
          
          .slip-container {
            box-shadow: none;
            border: 1px solid #ddd;
          }
          
          .no-print {
            display: none;
          }
        }
        
        @page {
          margin: 1cm;
          size: A5;
        }
      </style>
    </head>
    <body>
      <div class="slip-container">
        <div class="slip-header">
          <h1>💰 PAYMENT RECEIPT</h1>
          <h2>₹${payment.amount.toFixed(2)}</h2>
          <p>Payment Successfully Received</p>
        </div>
        
        <div class="slip-content">
          <div class="company-info">
            <img src="${companyInfo.logo}" alt="Company Logo" />
            <h3>${companyInfo.name}</h3>
            <p>📍 ${companyInfo.location}</p>
            <p>📱 ${companyInfo.mobile} | ✉️ ${companyInfo.email}</p>
            <p>🏢 GST: ${companyInfo.gst}</p>
          </div>
          
          <div class="slip-details">
            <div class="detail-section">
              <h4>📋 Bill Information</h4>
              <div class="detail-item">
                <span class="detail-label">Bill No:</span>
                <span class="detail-value">${bill.billNumber}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Customer:</span>
                <span class="detail-value">${bill.customerName}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Material:</span>
                <span class="detail-value">${bill.material}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Bill Amount:</span>
                <span class="detail-value">₹${bill.amount.toFixed(2)}</span>
              </div>
            </div>
            
            <div class="detail-section">
              <h4>💳 Payment Details</h4>
              <div class="detail-item">
                <span class="detail-label">Payment Date:</span>
                <span class="detail-value">${new Date(payment.date).toLocaleDateString('en-IN')}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Payment Time:</span>
                <span class="detail-value">${new Date(payment.date).toLocaleTimeString('en-IN')}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Method:</span>
                <span class="detail-value">${payment.method.toUpperCase()}</span>
              </div>
              ${payment.reference ? `
                <div class="detail-item">
                  <span class="detail-label">Reference:</span>
                  <span class="detail-value">${payment.reference}</span>
                </div>
              ` : ''}
            </div>
          </div>
          
          <div class="amount-highlight">
            <h3>PAYMENT RECEIVED: ₹${payment.amount.toFixed(2)}</h3>
            <div class="payment-method">${payment.method.toUpperCase()}</div>
            <p style="margin-top: 15px;">
              <strong>Remaining Balance: ₹${(bill.amount - bill.paidAmount - payment.amount).toFixed(2)}</strong>
            </p>
          </div>
          
          <div class="decorative-line"></div>
          
          <div style="text-align: center; color: #666; font-size: 14px;">
            <p><strong>Receipt ID:</strong> PAY-${payment.id}</p>
            <p><strong>Generated:</strong> ${new Date().toLocaleString('en-IN')}</p>
          </div>
        </div>
        
        <div class="slip-footer">
          <h4>🙏 Thank You for Your Payment!</h4>
          <p>This is a computer-generated payment receipt</p>
          <p>For any queries, contact: ${companyInfo.mobile}</p>
          <div class="decorative-line"></div>
          <p style="font-size: 12px; color: #999;">
            Powered by Stone Crusher Management System
          </p>
        </div>
      </div>
      
      <div class="no-print" style="text-align: center; margin: 20px;">
        <button onclick="window.print()" style="
          background: linear-gradient(135deg, #10B981, #059669);
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          margin: 0 10px;
          box-shadow: 0 4px 15px rgba(16,185,129,0.3);
        ">🖨️ Print Slip</button>
        
        <button onclick="window.close()" style="
          background: linear-gradient(135deg, #6B7280, #4B5563);
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          margin: 0 10px;
          box-shadow: 0 4px 15px rgba(107,114,128,0.3);
        ">❌ Close</button>
      </div>
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
  
  setTimeout(() => {
    printWindow.focus();
  }, 500);
};

export const generatePDF = (bill: Bill, companyInfo: CompanyInfo): void => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Bill - ${bill.billNumber}</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Arial', sans-serif;
          line-height: 1.6;
          color: #333;
          background: #f8f9fa;
          padding: 20px;
        }
        
        .bill-container {
          background: white;
          max-width: 800px;
          margin: 0 auto;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          border: 2px solid #3B82F6;
        }
        
        .header {
          background: linear-gradient(135deg, #3B82F6, #1D4ED8);
          color: white;
          padding: 30px;
          text-align: center;
          position: relative;
        }
        
        .header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="white" opacity="0.1"/><circle cx="75" cy="75" r="1" fill="white" opacity="0.1"/><circle cx="50" cy="10" r="0.5" fill="white" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
          opacity: 0.3;
        }
        
        .logo-section {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          position: relative;
          z-index: 1;
        }
        
        .logo {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          border: 4px solid white;
          margin-right: 20px;
          object-fit: cover;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }
        
        .company-title {
          text-align: left;
        }
        
        .company-title h1 {
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 5px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        
        .company-title p {
          font-size: 14px;
          opacity: 0.9;
          margin: 2px 0;
        }
        
        .bill-header {
          background: #f8f9fa;
          padding: 20px 30px;
          border-bottom: 3px solid #3B82F6;
        }
        
        .bill-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-bottom: 20px;
        }
        
        .bill-number {
          text-align: right;
        }
        
        .bill-number h2 {
          font-size: 24px;
          color: #3B82F6;
          margin-bottom: 5px;
        }
        
        .bill-number p {
          color: #666;
          font-size: 14px;
        }
        
        .content {
          padding: 30px;
        }
        
        .section {
          margin-bottom: 25px;
        }
        
        .section-title {
          background: linear-gradient(90deg, #3B82F6, #1D4ED8);
          color: white;
          padding: 10px 15px;
          border-radius: 8px;
          font-weight: bold;
          margin-bottom: 15px;
          font-size: 16px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-bottom: 30px;
        }
        
        .detail-item {
          display: flex;
          justify-content: space-between;
          padding: 8px 0;
          border-bottom: 1px dotted #ddd;
        }
        
        .detail-label {
          font-weight: bold;
          color: #555;
        }
        
        .detail-value {
          color: #333;
        }
        
        .material-section {
          background: linear-gradient(135deg, #f8f9fa, #e9ecef);
          padding: 20px;
          border-radius: 10px;
          border-left: 5px solid #3B82F6;
          margin: 20px 0;
        }
        
        .calculation-table {
          width: 100%;
          border-collapse: collapse;
          margin: 20px 0;
          background: white;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        .calculation-table th,
        .calculation-table td {
          padding: 15px;
          text-align: left;
          border-bottom: 1px solid #eee;
        }
        
        .calculation-table th {
          background: linear-gradient(135deg, #3B82F6, #1D4ED8);
          color: white;
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .calculation-table tr:hover {
          background: #f8f9fa;
        }
        
        .amount-section {
          background: linear-gradient(135deg, #10B981, #059669);
          color: white;
          padding: 25px;
          border-radius: 15px;
          text-align: center;
          margin: 30px 0;
          position: relative;
          overflow: hidden;
        }
        
        .amount-section::before {
          content: '₹';
          position: absolute;
          top: -20px;
          right: -20px;
          font-size: 120px;
          opacity: 0.1;
          font-weight: bold;
        }
        
        .amount-section h2 {
          font-size: 32px;
          margin-bottom: 10px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        
        .payment-status {
          display: inline-block;
          padding: 8px 20px;
          border-radius: 25px;
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-top: 10px;
        }
        
        .status-paid {
          background: rgba(255,255,255,0.2);
          border: 2px solid rgba(255,255,255,0.5);
        }
        
        .status-partial {
          background: rgba(251,191,36,0.9);
          color: #92400e;
        }
        
        .status-pending {
          background: rgba(239,68,68,0.9);
          color: white;
        }
        
        .footer {
          background: #f8f9fa;
          padding: 25px;
          text-align: center;
          border-top: 3px solid #3B82F6;
          color: #666;
        }
        
        .footer h3 {
          color: #3B82F6;
          margin-bottom: 10px;
          font-size: 18px;
        }
        
        .footer p {
          margin: 5px 0;
          font-size: 14px;
        }
        
        .decorative-line {
          height: 4px;
          background: linear-gradient(90deg, #3B82F6, #10B981, #F97316);
          margin: 20px 0;
          border-radius: 2px;
        }
        
        @media print {
          body {
            background: white;
            padding: 0;
          }
          
          .bill-container {
            box-shadow: none;
            border: 1px solid #ddd;
          }
          
          .no-print {
            display: none;
          }
        }
        
        @page {
          margin: 1cm;
          size: A4;
        }
      </style>
    </head>
    <body>
      <div class="bill-container">
        <div class="header">
          <div class="logo-section">
            <img src="${companyInfo.logo}" alt="Company Logo" class="logo" />
            <div class="company-title">
              <h1>${companyInfo.name}</h1>
              <p><strong>📍 Location:</strong> ${companyInfo.location}</p>
              <p><strong>📱 Mobile:</strong> ${companyInfo.mobile}</p>
              <p><strong>✉️ Email:</strong> ${companyInfo.email}</p>
              <p><strong>🏢 GST:</strong> ${companyInfo.gst}</p>
            </div>
          </div>
        </div>
        
        <div class="bill-header">
          <div class="bill-info">
            <div>
              <h3 style="color: #3B82F6; margin-bottom: 10px;">📋 INVOICE DETAILS</h3>
              <p><strong>Survey No:</strong> ${companyInfo.surveyNumber}</p>
              <p><strong>Block No:</strong> ${companyInfo.blockNumber}</p>
              <p><strong>SSP No:</strong> ${companyInfo.sspNumber}</p>
            </div>
            <div class="bill-number">
              <h2>BILL NO: ${bill.billNumber}</h2>
              <p><strong>Date:</strong> ${new Date(bill.date).toLocaleDateString('en-IN', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</p>
              <p><strong>Time:</strong> ${new Date(bill.date).toLocaleTimeString('en-IN')}</p>
            </div>
          </div>
        </div>
        
        <div class="content">
          <div class="details-grid">
            <div class="section">
              <div class="section-title">👤 Customer Information</div>
              <div class="detail-item">
                <span class="detail-label">Customer Name:</span>
                <span class="detail-value">${bill.customerName}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Mobile Number:</span>
                <span class="detail-value">${bill.mobileNumber || 'N/A'}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Address:</span>
                <span class="detail-value">${bill.customerAddress || 'N/A'}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Vehicle Number:</span>
                <span class="detail-value">${bill.vehicleNumber || 'N/A'}</span>
              </div>
            </div>
            
            <div class="section">
              <div class="section-title">🏢 Company Owners</div>
              ${companyInfo.owners.map(owner => `
                <div class="detail-item">
                  <span class="detail-value">• ${owner}</span>
                </div>
              `).join('')}
              <div class="detail-item">
                <span class="detail-label">Lease Holder:</span>
                <span class="detail-value" style="font-size: 12px;">${companyInfo.leaseHolder}</span>
              </div>
            </div>
          </div>
          
          <div class="decorative-line"></div>
          
          <div class="material-section">
            <div class="section-title">🏗️ Material & Calculation Details</div>
            <table class="calculation-table">
              <thead>
                <tr>
                  <th>Material Type</th>
                  <th>Weight (MT)</th>
                  <th>Rate (₹ per MT)</th>
                  <th>Total Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>${bill.material}</strong></td>
                  <td><strong>${bill.weight} MT</strong></td>
                  <td><strong>₹${bill.rate.toFixed(2)}</strong></td>
                  <td><strong>₹${bill.amount.toFixed(2)}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div class="amount-section">
            <h2>TOTAL AMOUNT: ₹${bill.amount.toFixed(2)}</h2>
            <div class="payment-status ${bill.paymentStatus === 'paid' ? 'status-paid' : bill.paymentStatus === 'partial' ? 'status-partial' : 'status-pending'}">
              Payment Status: ${bill.paymentStatus.toUpperCase()}
            </div>
            ${bill.paidAmount > 0 ? `
              <p style="margin-top: 15px; font-size: 18px;">
                <strong>Paid Amount: ₹${bill.paidAmount.toFixed(2)}</strong><br>
                <strong>Remaining: ₹${(bill.amount - bill.paidAmount).toFixed(2)}</strong>
              </p>
            ` : ''}
          </div>
        </div>
        
        <div class="footer">
          <h3>🙏 Thank You for Your Business!</h3>
          <p>This is a computer-generated invoice from ${companyInfo.name}</p>
          <p>For any queries, please contact us at ${companyInfo.mobile} or ${companyInfo.email}</p>
          <div class="decorative-line"></div>
          <p style="font-size: 12px; color: #999;">
            Generated on ${new Date().toLocaleString('en-IN')} | 
            Powered by Stone Crusher Management System
          </p>
        </div>
      </div>
      
      <div class="no-print" style="text-align: center; margin: 20px;">
        <button onclick="window.print()" style="
          background: linear-gradient(135deg, #3B82F6, #1D4ED8);
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          margin: 0 10px;
          box-shadow: 0 4px 15px rgba(59,130,246,0.3);
        ">🖨️ Print Bill</button>
        
        <button onclick="window.close()" style="
          background: linear-gradient(135deg, #6B7280, #4B5563);
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          margin: 0 10px;
          box-shadow: 0 4px 15px rgba(107,114,128,0.3);
        ">❌ Close</button>
      </div>
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
  
  setTimeout(() => {
    printWindow.focus();
  }, 500);
};