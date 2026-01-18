
import React from 'react';



export default function MinimalTemplate({ invoice, logo }) {

  return (

    <div className="p-4 max-w-2xl mx-auto bg-white">

      {/* Header */}

      <div className="mb-6">

        {logo ? (

          <img src={logo} alt="Company Logo" className="h-12 mb-2" />

        ) : (

          <div className="text-xl font-bold text-gray-800">Company</div>

        )}

      </div>



      {/* Title and Number */}

      <div className="mb-8">

        <h1 className="text-2xl font-bold text-gray-900">Invoice {invoice.invoiceNumber}</h1>

        <p className="text-gray-600">{invoice.date}</p>

      </div>



      {/* Details */}

      <div className="mb-8 space-y-2">

        <p className="text-gray-800">

          <span className="font-semibold">Customer:</span> {invoice.customer}

        </p>

        <p className="text-gray-800">

          <span className="font-semibold">Amount:</span> ${invoice.amount.toFixed(2)}

        </p>

        <p className="text-gray-800 capitalize">

          <span className="font-semibold">Status:</span> {invoice.status}

        </p>

      </div>

    </div>

  );

}
