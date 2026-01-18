
import React, { useState, useEffect } from 'react';

import Dashboard from '../components/Dashboard';

import InvoiceListing from '../components/InvoiceListing';

import LogoUpload from '../components/LogoUpload';



export default function HomePage({ onEditInvoice }) {

  const [invoices, setInvoices] = useState([]);

  const [companyLogo, setCompanyLogo] = useState(null);

  const [filter, setFilter] = useState({ customer: '', status: '' });



  useEffect(() => {

    // Load invoices from storage

    const stored = localStorage.getItem('invoices');

    if (stored) {

      setInvoices(JSON.parse(stored));

    }

  }, []);



  const handleNewInvoice = () => {

    const newInvoice = {

      id: Date.now().toString(),

      invoiceNumber: `INV-${Date.now()}`,

      customer: '',

      status: 'draft',

      amount: 0,

      date: new Date().toISOString().split('T')[0],

      template: 'default',

    };

    setInvoices([newInvoice, ...invoices]);

    localStorage.setItem('invoices', JSON.stringify([newInvoice, ...invoices]));

    onEditInvoice(newInvoice.id);

  };



  const handleDeleteInvoice = (id) => {

    const updated = invoices.filter((inv) => inv.id !== id);

    setInvoices(updated);

    localStorage.setItem('invoices', JSON.stringify(updated));

  };



  const handleLogoUpload = (logoData) => {

    setCompanyLogo(logoData);

    localStorage.setItem('companyLogo', logoData);

  };



  const filteredInvoices = invoices.filter((inv) => {

    if (filter.customer && !inv.customer.toLowerCase().includes(filter.customer.toLowerCase())) {

      return false;

    }

    if (filter.status && inv.status !== filter.status) {

      return false;

    }

    return true;

  });



  return (

    <div className="min-h-screen bg-gray-50 p-6">

      <div className="max-w-7xl mx-auto">

        <Dashboard onNewInvoice={handleNewInvoice} />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-6">

          <div className="lg:col-span-1">

            <LogoUpload onUpload={handleLogoUpload} currentLogo={companyLogo} />

          </div>

          <div className="lg:col-span-3">

            <InvoiceListing

              invoices={filteredInvoices}

              filter={filter}

              onFilterChange={setFilter}

              onEdit={onEditInvoice}

              onDelete={handleDeleteInvoice}

            />

          </div>

        </div>

      </div>

    </div>

  );

}
