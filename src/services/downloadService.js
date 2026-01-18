/**
 * Download Service - Handles invoice exports
 */

export class DownloadService {
  /**
   * Download invoice as JSON
   */
  static downloadJSON(invoice) {
    const dataStr = JSON.stringify(invoice, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    this.triggerDownload(dataBlob, `Invoice-${invoice.invoiceNumber}.json`);
  }

  /**
   * Download invoice as CSV
   */
  static downloadCSV(invoice) {
    const csvContent = this.invoiceToCSV(invoice);
    const dataBlob = new Blob([csvContent], { type: 'text/csv' });
    this.triggerDownload(dataBlob, `Invoice-${invoice.invoiceNumber}.csv`);
  }

  /**
   * Download invoice as HTML (printable)
   */
  static downloadHTML(invoice, logo) {
    const htmlContent = this.invoiceToHTML(invoice, logo);
    const dataBlob = new Blob([htmlContent], { type: 'text/html' });
    this.triggerDownload(dataBlob, `Invoice-${invoice.invoiceNumber}.html`);
  }

  /**
   * Print invoice directly
   */
  static printInvoice(invoice, logo) {
    const htmlContent = this.invoiceToHTML(invoice, logo);
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.print();
  }

  /**
   * Convert invoice to CSV format
   */
  static invoiceToCSV(invoice) {
    const rows = [
      ['Invoice Number', invoice.invoiceNumber],
      ['Customer', invoice.customer],
      ['Amount', invoice.amount],
      ['Status', invoice.status],
      ['Date', invoice.date],
      ['Template', invoice.template],
      ['Created', invoice.createdAt],
      ['Updated', invoice.updatedAt],
    ];
    return rows.map(row => row.join(',')).join('\n');
  }

  /**
   * Convert invoice to HTML format
   */
  static invoiceToHTML(invoice, logo) {
    return `<!DOCTYPE html>
<html>
<head>
  <title>Invoice ${invoice.invoiceNumber}</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 20px;
      color: #333;
    }
    .container {
      max-width: 900px;
      margin: 0 auto;
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 8px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 30px;
      border-bottom: 2px solid #007bff;
      padding-bottom: 20px;
    }
    .logo {
      max-width: 150px;
    }
    .logo img {
      max-width: 100%;
      height: auto;
    }
    .title {
      text-align: right;
    }
    .title h1 {
      margin: 0;
      color: #007bff;
    }
    .title p {
      margin: 5px 0;
      color: #666;
    }
    .details {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
      margin-bottom: 30px;
    }
    .detail-section h3 {
      margin-top: 0;
      color: #333;
      border-bottom: 1px solid #ddd;
      padding-bottom: 10px;
    }
    .detail-section p {
      margin: 8px 0;
    }
    .amount-box {
      background: #f0f0f0;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 30px;
    }
    .amount-box h2 {
      margin: 0 0 10px 0;
      color: #333;
    }
    .amount-box .amount {
      font-size: 32px;
      color: #007bff;
      font-weight: bold;
    }
    .status {
      display: inline-block;
      padding: 8px 16px;
      border-radius: 20px;
      font-weight: bold;
      font-size: 14px;
    }
    .status.draft {
      background: #e9ecef;
      color: #333;
    }
    .status.sent {
      background: #cfe2ff;
      color: #084298;
    }
    .status.paid {
      background: #d1e7dd;
      color: #0f5132;
    }
    .status.overdue {
      background: #f8d7da;
      color: #842029;
    }
    .footer {
      border-top: 1px solid #ddd;
      margin-top: 30px;
      padding-top: 20px;
      text-align: center;
      color: #666;
      font-size: 12px;
    }
    @media print {
      body {
        margin: 0;
        padding: 0;
      }
      .no-print {
        display: none;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">
        ${logo ? `<img src="${logo}" alt="Company Logo">` : '<div style="color: #ccc;">Company Logo</div>'}
      </div>
      <div class="title">
        <h1>INVOICE</h1>
        <p>#${invoice.invoiceNumber}</p>
      </div>
    </div>

    <div class="details">
      <div class="detail-section">
        <h3>Bill To</h3>
        <p><strong>${invoice.customer}</strong></p>
      </div>
      <div class="detail-section">
        <h3>Invoice Details</h3>
        <p><strong>Date:</strong> ${invoice.date}</p>
        <p><strong>Template:</strong> ${invoice.template}</p>
      </div>
    </div>

    <div class="amount-box">
      <h2>Total Amount</h2>
      <div class="amount">$${invoice.amount.toFixed(2)}</div>
      <p style="margin: 10px 0 0 0;">
        Status: <span class="status ${invoice.status}">${invoice.status.toUpperCase()}</span>
      </p>
    </div>

    <div class="footer">
      <p>Thank you for your business!</p>
      <p>Generated on ${new Date().toLocaleDateString()}</p>
    </div>
  </div>
</body>
</html>`;
  }

  /**
   * Trigger browser download
   */
  static triggerDownload(blob, filename) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }
}
