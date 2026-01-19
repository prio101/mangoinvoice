
import React, { useState, useEffect } from 'react';
import Dashboard from '../components/Dashboard';
import InvoiceListing from '../components/InvoiceListing';
import LogoUpload from '../components/LogoUpload';
import { StorageService } from '../services/storageService';
import { InvoiceService } from '../services/invoiceService';



export default function HomePage({ onEditInvoice }) {

  const [invoices, setInvoices] = useState([]);

  const [companyLogo, setCompanyLogo] = useState(null);

  const [filter, setFilter] = useState({ customer: '', status: '' });

  const [isLoading, setIsLoading] = useState(true);



  useEffect(() => {

    // Load invoices and logo from database

    const loadData = async () => {

      try {

        const storedInvoices = await InvoiceService.getAllInvoices();

        setInvoices(storedInvoices);



        const storedLogo = await StorageService.getItem('companyLogo');

        if (storedLogo) {

          setCompanyLogo(storedLogo);

        }

      } catch (error) {

        console.error('Error loading data:', error);

      } finally {

        setIsLoading(false);

      }

    };



    loadData();

  }, []);



  const handleNewInvoice = async () => {

    const newInvoice = {

      id: Date.now().toString(),

      invoiceNumber: `INV-${Date.now()}`,

      customer: '',

      status: 'draft',

      amount: 0,

      date: new Date().toISOString().split('T')[0],

      template: 'default',

    };

    try {

      const created = await InvoiceService.createInvoice(newInvoice);

      setInvoices([created, ...invoices]);

      onEditInvoice(created.id);

    } catch (error) {

      console.error('Error creating invoice:', error);

    }

  };



  const handleDeleteInvoice = async (id) => {

    try {

      await InvoiceService.deleteInvoice(id);

      const updated = invoices.filter((inv) => inv.id !== id);

      setInvoices(updated);

    } catch (error) {

      console.error('Error deleting invoice:', error);

    }

  };



  const handleLogoUpload = async (logoData) => {

    setCompanyLogo(logoData);

    try {

      await StorageService.setItem('companyLogo', logoData);

    } catch (error) {

      console.error('Error saving logo:', error);

    }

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



  if (isLoading) {

    return (

      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">

        <div className="text-center">

          <p className="text-gray-600">Loading...</p>

        </div>

      </div>

    );

  }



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
