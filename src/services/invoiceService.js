/**
 * Invoice Service - Manages invoice data operations using SQLite database
 */

export class InvoiceService {
  static STORAGE_KEY = 'invoices';

  static async getAllInvoices() {
    try {
      const invoices = await window.electron.ipcRenderer.invoke('db-get-all-invoices', {});
      return invoices;
    } catch (error) {
      console.error('Error loading invoices:', error);
      return [];
    }
  }

  static async getInvoiceById(id) {
    try {
      const invoice = await window.electron.ipcRenderer.invoke('db-get-invoice-by-id', { id });
      return invoice;
    } catch (error) {
      console.error('Error getting invoice:', error);
      return null;
    }
  }

  static async createInvoice(invoiceData) {
    try {
      const newInvoice = {
        ...invoiceData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      const result = await window.electron.ipcRenderer.invoke('db-create-invoice', newInvoice);
      return result;
    } catch (error) {
      console.error('Error creating invoice:', error);
      return null;
    }
  }

  static async updateInvoice(id, invoiceData) {
    try {
      const updatedData = {
        ...invoiceData,
        updatedAt: new Date().toISOString(),
      };
      const result = await window.electron.ipcRenderer.invoke('db-update-invoice', { id, data: updatedData });
      return result;
    } catch (error) {
      console.error('Error updating invoice:', error);
      return null;
    }
  }

  static async deleteInvoice(id) {
    try {
      const result = await window.electron.ipcRenderer.invoke('db-delete-invoice', { id });
      return result;
    } catch (error) {
      console.error('Error deleting invoice:', error);
      return false;
    }
  }

  static async searchInvoices(query) {
    try {
      const invoices = await window.electron.ipcRenderer.invoke('db-search-invoices', { query });
      return invoices;
    } catch (error) {
      console.error('Error searching invoices:', error);
      return [];
    }
  }

  static async filterInvoices(filters = {}) {
    try {
      const invoices = await window.electron.ipcRenderer.invoke('db-filter-invoices', filters);
      return invoices;
    } catch (error) {
      console.error('Error filtering invoices:', error);
      return [];
    }
  }

  static async getStatistics() {
    try {
      const stats = await window.electron.ipcRenderer.invoke('db-get-statistics', {});
      return stats;
    } catch (error) {
      console.error('Error getting statistics:', error);
      return {
        totalInvoices: 0,
        totalAmount: 0,
        paidAmount: 0,
        pendingAmount: 0,
      };
    }
  }
}
