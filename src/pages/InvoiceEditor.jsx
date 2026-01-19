
import React, { useState, useEffect } from 'react';

import InvoiceForm from '../components/InvoiceForm';

import { DownloadService } from '../services/downloadService';

import { InvoiceService } from '../services/invoiceService';

import { StorageService } from '../services/storageService';



export default function InvoiceEditor({ invoiceId, onBack }) {

  const [invoice, setInvoice] = useState(null);

  const [showDownloadMenu, setShowDownloadMenu] = useState(false);

  const [isLoading, setIsLoading] = useState(true);



  useEffect(() => {

    const loadInvoice = async () => {

      try {

        const found = await InvoiceService.getInvoiceById(invoiceId);

        if (found) {

          setInvoice(found);

        }

      } catch (error) {

        console.error('Error loading invoice:', error);

      } finally {

        setIsLoading(false);

      }

    };



    loadInvoice();

  }, [invoiceId]);



  const handleSave = async (updatedInvoice) => {

    try {

      await InvoiceService.updateInvoice(invoiceId, updatedInvoice);

      onBack();

    } catch (error) {

      console.error('Error saving invoice:', error);

    }

  };



  const handleDownload = async (format) => {

    try {

      const logo = await StorageService.getItem('companyLogo');

      switch (format) {

        case 'json':

          DownloadService.downloadJSON(invoice);

          break;

        case 'csv':

          DownloadService.downloadCSV(invoice);

          break;

        case 'html':

          DownloadService.downloadHTML(invoice, logo);

          break;

        case 'print':

          DownloadService.printInvoice(invoice, logo);

          break;

      }

      setShowDownloadMenu(false);

    } catch (error) {

      console.error('Error handling download:', error);

    }

  };



  if (isLoading) {

    return <div className="p-6 text-center">Loading...</div>;

  }



  if (!invoice) {

    return <div className="p-6 text-center">Invoice not found</div>;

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
                  onClick={() => handleDownload('json')}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Download as JSON
                </button>
                <button
                  onClick={() => handleDownload('csv')}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Download as CSV
                </button>
                <button
                  onClick={() => handleDownload('html')}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Download as HTML
                </button>
                <button
                  onClick={() => handleDownload('print')}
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
