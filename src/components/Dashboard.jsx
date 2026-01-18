
import React from 'react';



export default function Dashboard({ onNewInvoice }) {

  return (

    <div className="bg-white rounded-lg shadow-md p-8">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold text-gray-900">Invoice Generator</h1>

          <p className="text-gray-600 mt-2">Manage and create professional invoices</p>

        </div>

        <button

          onClick={onNewInvoice}

          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"

        >

          + New Invoice

        </button>

      </div>

    </div>

  );

}
