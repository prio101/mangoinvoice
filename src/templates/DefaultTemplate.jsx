
import React from 'react';



export default function DefaultTemplate({ invoice, logo }) {

  return (

    <div className="p-8 max-w-2xl mx-auto bg-white">

      {/* Header with Logo */}

      <div className="flex justify-between items-start mb-8 border-b pb-6">

        <div>

          {logo ? (

            <img src={logo} alt="Company Logo" className="h-16 mb-2" />

          ) : (

            <div className="text-2xl font-bold text-gray-800">Your Company</div>

          )}

          <p className="text-gray-600 text-sm">Professional Invoice</p>

        </div>

        <div className="text-right">

          <h1 className="text-3xl font-bold text-gray-900">INVOICE</h1>

          <p className="text-gray-600 mt-2">#{invoice.invoiceNumber}</p>

        </div>

      </div>



      {/* Invoice Details */}

      <div className="grid grid-cols-2 gap-8 mb-8">

        <div>

          <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">

            Bill To

          </h3>

          <p className="text-lg font-semibold text-gray-900">{invoice.customer}</p>

        </div>

        <div className="text-right">

          <p className="text-sm text-gray-600">

            <span className="font-semibold">Invoice Date:</span> {invoice.date}

          </p>

        </div>

      </div>



      {/* Amount Summary */}

      <div className="mb-8 border-t border-b py-6">

        <div className="text-right">

          <div className="flex justify-end gap-4">

            <span className="text-lg font-semibold text-gray-700">Total Amount:</span>

            <span className="text-2xl font-bold text-gray-900">

              ${invoice.amount.toFixed(2)}

            </span>

          </div>

        </div>

      </div>



      {/* Status */}

      <div className="flex justify-between items-center">

        <div>

          <span className="text-xs font-semibold text-gray-600 uppercase">Status:</span>

          <span className={`ml-2 px-3 py-1 rounded-full text-sm font-semibold capitalize`}>

            {invoice.status}

          </span>

        </div>

      </div>

    </div>

  );

}
