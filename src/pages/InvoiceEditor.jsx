
import React, { useState, useEffect } from 'react';

import InvoiceForm from '../components/InvoiceForm';
import { DownloadService } from '../services/downloadService';



export default function InvoiceEditor({ invoiceId, onBack }) {

  const [invoice, setInvoice] = useState(null);
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);



  useEffect(() => {

    const stored = localStorage.getItem('invoices');

    if (stored) {

      const invoices = JSON.parse(stored);

      const found = invoices.find((inv) => inv.id === invoiceId);

      if (found) {

        setInvoice(found);

      }

    }

  }, [invoiceId]);



  const handleSave = (updatedInvoice) => {

    const stored = localStorage.getItem('invoices');

    const invoices = stored ? JSON.parse(stored) : [];

    const index = invoices.findIndex((inv) => inv.id === invoiceId);

    if (index !== -1) {

      invoices[index] = updatedInvoice;

      localStorage.setItem('invoices', JSON.stringify(invoices));

    }

    onBack();

  };



  if (!invoice) {

    return <div className="p-6">Loading...</div>;

  }



  return (

    <div className="min-h-screen bg-gray-50 p-6">

      <div className="max-w-4xl mx-auto">

        <div className="flex gap-2 mb-6">
          <button

            onClick={onBack}

            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"

          >

            ← Back to Home

          </button>

          <div className="relative">
            <button
              onClick={() => setShowDownloadMenu(!showDownloadMenu)}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              ⬇️ Download Invoice
            </button>
            {showDownloadMenu && (
              <div className="absolute top-12 left-0 mt-1 w-48 bg-white border border-gray-300 rounded-lg shadow-lg z-50">
                <button
                  onClick={() => {
                    DownloadService.downloadJSON(invoice);
                    setShowDownloadMenu(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Download as JSON
                </button>
                <button
                  onClick={() => {
                    DownloadService.downloadCSV(invoice);
                    setShowDownloadMenu(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Download as CSV
                </button>
                <button
                  onClick={() => {
                    const logo = localStorage.getItem('companyLogo');
                    DownloadService.downloadHTML(invoice, logo);
                    setShowDownloadMenu(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Download as HTML
                </button>
                <button
                  onClick={() => {
                    const logo = localStorage.getItem('companyLogo');
                    DownloadService.printInvoice(invoice, logo);
                    setShowDownloadMenu(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 border-t"
                >
                  Print Invoice
                </button>
              </div>
            )}
          </div>
        </div>

        <InvoiceForm invoice={invoice} onSave={handleSave} />

      </div>

    </div>

  );

}
