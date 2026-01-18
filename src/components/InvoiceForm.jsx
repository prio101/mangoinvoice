
import React, { useState } from 'react';



export default function InvoiceForm({ invoice, onSave }) {

  const [formData, setFormData] = useState(invoice);



  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({

      ...prev,

      [name]: name === 'amount' ? parseFloat(value) || 0 : value,

    }));

  };



  const handleSave = (e) => {

    e.preventDefault();

    onSave(formData);

  };



  return (

    <div className="bg-white rounded-lg shadow-md p-8">

      <h2 className="text-2xl font-bold text-gray-900 mb-6">Edit Invoice</h2>



      <form onSubmit={handleSave} className="space-y-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Invoice Number */}

          <div>

            <label className="block text-sm font-medium text-gray-700 mb-2">Invoice Number</label>

            <input

              type="text"

              name="invoiceNumber"

              value={formData.invoiceNumber}

              onChange={handleChange}

              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

              readOnly

            />

          </div>



          {/* Date */}

          <div>

            <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>

            <input

              type="date"

              name="date"

              value={formData.date}

              onChange={handleChange}

              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

            />

          </div>



          {/* Customer */}

          <div>

            <label className="block text-sm font-medium text-gray-700 mb-2">Customer Name</label>

            <input

              type="text"

              name="customer"

              value={formData.customer}

              onChange={handleChange}

              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

              placeholder="Enter customer name"

            />

          </div>



          {/* Amount */}

          <div>

            <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>

            <input

              type="number"

              name="amount"

              value={formData.amount}

              onChange={handleChange}

              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

              placeholder="0.00"

              step="0.01"

            />

          </div>



          {/* Status */}

          <div>

            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>

            <select

              name="status"

              value={formData.status}

              onChange={handleChange}

              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

            >

              <option value="draft">Draft</option>

              <option value="sent">Sent</option>

              <option value="paid">Paid</option>

              <option value="overdue">Overdue</option>

            </select>

          </div>



          {/* Template */}

          <div>

            <label className="block text-sm font-medium text-gray-700 mb-2">Template</label>

            <select

              name="template"

              value={formData.template}

              onChange={handleChange}

              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

            >

              <option value="default">Default Template</option>

              <option value="minimal">Minimal Template</option>

              <option value="professional">Professional Template</option>

            </select>

          </div>

        </div>



        {/* Submit Button */}

        <div className="flex gap-4">

          <button

            type="submit"

            className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"

          >

            Save Invoice

          </button>

          <button

            type="button"

            className="px-6 py-3 bg-gray-300 text-gray-800 font-semibold rounded-lg hover:bg-gray-400 transition"

            onClick={() => window.history.back()}

          >

            Cancel

          </button>

        </div>

      </form>

    </div>

  );

}
