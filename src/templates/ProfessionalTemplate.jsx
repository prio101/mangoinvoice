import React from 'react';



export default function ProfessionalTemplate({ invoice, logo }) {

  return (

    <div className="p-10 max-w-2xl mx-auto bg-white">

      {/* Header with Accent */}

      <div className="border-l-4 border-blue-600 pl-4 mb-8">

        <div className="flex justify-between items-start">

          <div>

            {logo ? (

              <img src={logo} alt="Company Logo" className="h-20 mb-3" />

            ) : (

              <div className="text-3xl font-bold text-blue-600 mb-3">Your Company</div>

            )}

            <p className="text-gray-600 text-sm">Premium Invoice Services</p>

          </div>

          <div className="bg-blue-600 text-white p-4 rounded">

            <p className="text-2xl font-bold">{invoice.invoiceNumber}</p>

            <p className="text-xs">{invoice.date}</p>

          </div>

        </div>

      </div>



      {/* Divider */}

      <div className="h-1 bg-blue-600 mb-8"></div>



      {/* Client and Details */}

      <div className="grid grid-cols-2 gap-8 mb-8">

        <div>

          <h4 className="text-xs font-bold text-gray-700 uppercase tracking-widest mb-3">

            Billed To

          </h4>

          <p className="text-lg font-semibold text-gray-900">{invoice.customer}</p>

          <p className="text-sm text-gray-600 mt-2">Professional Services</p>

        </div>

        <div className="text-right">

          <p className="text-xs text-gray-600 uppercase font-semibold mb-4">Invoice Details</p>

          <div className="space-y-2 text-sm">

            <p>

              <span className="text-gray-600">Date:</span> <span className="font-semibold">{invoice.date}</span>

            </p>

            <p>

              <span className="text-gray-600">Status:</span>{' '}

              <span className="font-semibold capitalize">{invoice.status}</span>

            </p>

          </div>

        </div>

      </div>



      {/* Amount Box */}

      <div className="bg-gray-50 p-6 rounded mb-8 border-l-4 border-blue-600">

        <div className="flex justify-between items-center">

          <span className="text-lg font-semibold text-gray-700">Total Invoice Amount</span>

          <span className="text-3xl font-bold text-blue-600">${invoice.amount.toFixed(2)}</span>

        </div>

      </div>



      {/* Footer */}

      <div className="text-center text-xs text-gray-500 border-t pt-4">

        <p>Thank you for your business</p>

      </div>

    </div>

  );

}
