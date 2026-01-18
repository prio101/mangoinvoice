
import React, { useState } from 'react';

import HomePage from './pages/HomePage';

import InvoiceEditor from './pages/InvoiceEditor';



function App() {

  const [currentPage, setCurrentPage] = useState('home');

  const [selectedInvoiceId, setSelectedInvoiceId] = useState(null);



  const handleEditInvoice = (invoiceId) => {

    setSelectedInvoiceId(invoiceId);

    setCurrentPage('editor');

  };



  const handleBackToHome = () => {

    setSelectedInvoiceId(null);

    setCurrentPage('home');

  };



  return (

    <div className="min-h-screen bg-gray-50">

      {currentPage === 'home' ? (

        <HomePage onEditInvoice={handleEditInvoice} />

      ) : (

        <InvoiceEditor invoiceId={selectedInvoiceId} onBack={handleBackToHome} />

      )}

    </div>

  );

}



export default App;
