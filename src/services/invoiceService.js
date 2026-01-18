export class InvoiceService {
  static STORAGE_KEY = 'invoices';

  static getAllInvoices() {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading invoices:', error);
      return [];
    }
  }

  static getInvoiceById(id) {
    const invoices = this.getAllInvoices();
    return invoices.find((inv) => inv.id === id);
  }

  static createInvoice(invoiceData) {
    const invoices = this.getAllInvoices();
    const newInvoice = {
      ...invoiceData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    invoices.unshift(newInvoice);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(invoices));
    return newInvoice;
  }

  static updateInvoice(id, invoiceData) {
    const invoices = this.getAllInvoices();
    const index = invoices.findIndex((inv) => inv.id === id);
    if (index !== -1) {
      invoices[index] = { ...invoices[index], ...invoiceData, updatedAt: new Date().toISOString() };
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(invoices));
      return invoices[index];
    }
    return null;
  }

  static deleteInvoice(id) {
    const invoices = this.getAllInvoices();
    const filtered = invoices.filter((inv) => inv.id !== id);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filtered));
    return true;
  }

  static searchInvoices(query) {
    const invoices = this.getAllInvoices();
    return invoices.filter(
      (inv) =>
        inv.customer.toLowerCase().includes(query.toLowerCase()) ||
        inv.invoiceNumber.toLowerCase().includes(query.toLowerCase()),
    );
  }

  static filterInvoices(filters = {}) {
    let invoices = this.getAllInvoices();

    if (filters.status) {
      invoices = invoices.filter((inv) => inv.status === filters.status);
    }

    if (filters.customer) {
      invoices = invoices.filter((inv) =>
        inv.customer.toLowerCase().includes(filters.customer.toLowerCase()),
      );
    }

    if (filters.dateFrom) {
      invoices = invoices.filter((inv) => new Date(inv.date) >= new Date(filters.dateFrom));
    }

    if (filters.dateTo) {
      invoices = invoices.filter((inv) => new Date(inv.date) <= new Date(filters.dateTo));
    }

    return invoices;
  }

  static getStatistics() {
    const invoices = this.getAllInvoices();
    const totalInvoices = invoices.length;
    const totalAmount = invoices.reduce((sum, inv) => sum + inv.amount, 0);
    const paidAmount = invoices
      .filter((inv) => inv.status === 'paid')
      .reduce((sum, inv) => sum + inv.amount, 0);
    const pendingAmount = invoices
      .filter((inv) => inv.status !== 'paid')
      .reduce((sum, inv) => sum + inv.amount, 0);

    return {
      totalInvoices,
      totalAmount,
      paidAmount,
      pendingAmount,
    };
  }
}
