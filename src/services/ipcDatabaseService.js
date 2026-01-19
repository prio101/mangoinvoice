/**
 * IPC Database Service - Communicates with main Electron process for database operations
 * This module runs in the renderer process
 */

import { ipcRenderer } from 'electron';

export class IPCDatabaseService {
  /**
   * Set a key-value pair in the database
   */
  static async setItem(key, value) {
    try {
      const serialized = typeof value === 'string' ? value : JSON.stringify(value);
      const result = await ipcRenderer.invoke('db-set-item', { key, value: serialized });
      return result;
    } catch (error) {
      console.error('Error saving to database:', error);
      return false;
    }
  }

  /**
   * Get a value from the database by key
   */
  static async getItem(key, parse = true) {
    try {
      const value = await ipcRenderer.invoke('db-get-item', { key });
      return value && parse ? JSON.parse(value) : value;
    } catch (error) {
      console.error('Error reading from database:', error);
      return null;
    }
  }

  /**
   * Remove a key from the database
   */
  static async removeItem(key) {
    try {
      const result = await ipcRenderer.invoke('db-remove-item', { key });
      return result;
    } catch (error) {
      console.error('Error removing from database:', error);
      return false;
    }
  }

  /**
   * Clear all key-value pairs
   */
  static async clear() {
    try {
      const result = await ipcRenderer.invoke('db-clear', {});
      return result;
    } catch (error) {
      console.error('Error clearing database:', error);
      return false;
    }
  }

  /**
   * Get all keys from key-value store
   */
  static async getAllKeys() {
    try {
      const keys = await ipcRenderer.invoke('db-get-all-keys', {});
      return keys;
    } catch (error) {
      console.error('Error getting all keys:', error);
      return [];
    }
  }

  /**
   * Create an invoice record
   */
  static async createInvoice(invoiceData) {
    try {
      const result = await ipcRenderer.invoke('db-create-invoice', invoiceData);
      return result;
    } catch (error) {
      console.error('Error creating invoice:', error);
      return null;
    }
  }

  /**
   * Get all invoices
   */
  static async getAllInvoices() {
    try {
      const invoices = await ipcRenderer.invoke('db-get-all-invoices', {});
      return invoices;
    } catch (error) {
      console.error('Error getting invoices:', error);
      return [];
    }
  }

  /**
   * Get an invoice by ID
   */
  static async getInvoiceById(id) {
    try {
      const invoice = await ipcRenderer.invoke('db-get-invoice-by-id', { id });
      return invoice;
    } catch (error) {
      console.error('Error getting invoice:', error);
      return null;
    }
  }

  /**
   * Update an invoice
   */
  static async updateInvoice(id, invoiceData) {
    try {
      const result = await ipcRenderer.invoke('db-update-invoice', { id, data: invoiceData });
      return result;
    } catch (error) {
      console.error('Error updating invoice:', error);
      return null;
    }
  }

  /**
   * Delete an invoice
   */
  static async deleteInvoice(id) {
    try {
      const result = await ipcRenderer.invoke('db-delete-invoice', { id });
      return result;
    } catch (error) {
      console.error('Error deleting invoice:', error);
      return false;
    }
  }

  /**
   * Search invoices
   */
  static async searchInvoices(query) {
    try {
      const results = await ipcRenderer.invoke('db-search-invoices', { query });
      return results;
    } catch (error) {
      console.error('Error searching invoices:', error);
      return [];
    }
  }

  /**
   * Filter invoices
   */
  static async filterInvoices(filters = {}) {
    try {
      const results = await ipcRenderer.invoke('db-filter-invoices', filters);
      return results;
    } catch (error) {
      console.error('Error filtering invoices:', error);
      return [];
    }
  }

  /**
   * Get invoice statistics
   */
  static async getStatistics() {
    try {
      const stats = await ipcRenderer.invoke('db-get-statistics', {});
      return stats;
    } catch (error) {
      console.error('Error getting statistics:', error);
      return null;
    }
  }
}

// Export as StorageService for backward compatibility
export const StorageService = IPCDatabaseService;
