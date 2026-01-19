
import React, { useState } from 'react';

import { formatCurrency, groupByCustomer } from '../utils/helpers';
import { DownloadService } from '../services/downloadService';
import { StorageService } from '../services/storageService';



export default function InvoiceListing({ invoices, filter, onFilterChange, onEdit, onDelete }) {

  const [groupBy, setGroupBy] = useState('customer');
  const [openDropdown, setOpenDropdown] = useState(null);



  const grouped =

    groupBy === 'customer'

      ? groupByCustomer(invoices)

      : invoices.reduce((acc, inv) => {

          if (!acc[inv.status]) acc[inv.status] = [];

          acc[inv.status].push(inv);

          return acc;

        }, {});



  const handleDownload = async (invoice, format) => {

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

      setOpenDropdown(null);

    } catch (error) {

      console.error('Error handling download:', error);

    }

  };



  return (

    <div className="bg-white rounded-lg shadow-md p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Invoices</h2>



        {/* Filters */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">

          <input

            type="text"

            placeholder="Filter by customer..."

            value={filter.customer}

            onChange={(e) => onFilterChange({ ...filter, customer: e.target.value })}

            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

          />

          <select

            value={filter.status}

            onChange={(e) => onFilterChange({ ...filter, status: e.target.value })}

            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

          >

            <option value="">All Status</option>

            <option value="draft">Draft</option>

            <option value="sent">Sent</option>

            <option value="paid">Paid</option>

            <option value="overdue">Overdue</option>

          </select>

          <select

            value={groupBy}

            onChange={(e) => setGroupBy(e.target.value)}

            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

          >

            <option value="customer">Group by Customer</option>

            <option value="status">Group by Status</option>

          </select>

        </div>

      </div>



      {/* Grouped Invoices */}

      <div className="space-y-6">

        {Object.entries(grouped).map(([group, groupInvoices]) => (

          <div key={group}>

            <h3 className="text-lg font-semibold text-gray-800 mb-3 capitalize">{group}</h3>

            <div className="overflow-x-auto">

              <table className="w-full text-sm">

                <thead className="bg-gray-100 text-gray-700">

                  <tr>

                    <th className="px-4 py-2 text-left">Invoice #</th>

                    <th className="px-4 py-2 text-left">Customer</th>

                    <th className="px-4 py-2 text-left">Date</th>

                    <th className="px-4 py-2 text-left">Amount</th>

                    <th className="px-4 py-2 text-left">Status</th>

                    <th className="px-4 py-2 text-center">Actions</th>

                  </tr>

                </thead>

                <tbody>

                  {groupInvoices.map((invoice) => (

                    <tr key={invoice.id} className="border-b hover:bg-gray-50">

                      <td className="px-4 py-3 font-medium">{invoice.invoiceNumber}</td>

                      <td className="px-4 py-3">{invoice.customer || 'N/A'}</td>

                      <td className="px-4 py-3">{invoice.date}</td>

                      <td className="px-4 py-3">{formatCurrency(invoice.amount)}</td>

                      <td className="px-4 py-3">

                        <span

                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(

                            invoice.status,

                          )}`}

                        >

                          {invoice.status}

                        </span>

                      </td>

                      <td className="px-4 py-3 text-center space-x-1">
                        <button

                          onClick={() => onEdit(invoice.id)}

                          className="text-blue-600 hover:text-blue-800 font-medium"

                        >

                          Edit

                        </button>

                        <div className="relative inline-block">
                          <button
                            onClick={() => setOpenDropdown(openDropdown === invoice.id ? null : invoice.id)}
                            className="text-green-600 hover:text-green-800 font-medium"
                            title="Download invoice"
                          >
                            ⬇️
                          </button>
                          {openDropdown === invoice.id && (
                            <div className="absolute right-0 mt-1 w-40 bg-white border border-gray-300 rounded-lg shadow-lg z-50">
                              <button
                                onClick={() => handleDownload(invoice, 'json')}
                                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              >
                                Download as JSON
                              </button>
                              <button
                                onClick={() => handleDownload(invoice, 'csv')}
                                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              >
                                Download as CSV
                              </button>
                              <button
                                onClick={() => handleDownload(invoice, 'html')}
                                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              >
                                Download as HTML
                              </button>
                              <button
                                onClick={() => handleDownload(invoice, 'print')}
                                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 border-t"
                              >
                                Print Invoice
                              </button>
                            </div>
                          )}
                        </div>

                        <button

                          onClick={() => onDelete(invoice.id)}

                          className="text-red-600 hover:text-red-800 font-medium"

                        >

                          Delete

                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        ))}

      </div>



      {invoices.length === 0 && (

        <div className="text-center py-12">

          <p className="text-gray-500">No invoices yet. Create your first invoice!</p>

        </div>

      )}

    </div>

  );

}



function getStatusColor(status) {

  const colors = {

    draft: 'bg-gray-200 text-gray-800',

    sent: 'bg-blue-200 text-blue-800',

    paid: 'bg-green-200 text-green-800',

    overdue: 'bg-red-200 text-red-800',

  };

  return colors[status] || colors.draft;

}
