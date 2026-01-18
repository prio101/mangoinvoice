export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function groupByCustomer(invoices) {
  return invoices.reduce((acc, invoice) => {
    const customer = invoice.customer || 'Unassigned';
    if (!acc[customer]) {
      acc[customer] = [];
    }
    acc[customer].push(invoice);
    return acc;
  }, {});
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
