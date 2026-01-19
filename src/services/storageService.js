/**
 * Storage Service - Provides abstraction layer for data persistence
 * Uses SQLite database via IPC in Electron environment
 */

export class StorageService {
  static async setItem(key, value) {
    try {
      const serialized = typeof value === 'string' ? value : JSON.stringify(value);
      const result = await window.electron.ipcRenderer.invoke('db-set-item', { key, value: serialized });
      return result;
    } catch (error) {
      console.error('Error saving to storage:', error);
      return false;
    }
  }

  static async getItem(key, parse = true) {
    try {
      const value = await window.electron.ipcRenderer.invoke('db-get-item', { key });
      return value && parse ? JSON.parse(value) : value;
    } catch (error) {
      console.error('Error reading from storage:', error);
      return null;
    }
  }

  static async removeItem(key) {
    try {
      const result = await window.electron.ipcRenderer.invoke('db-remove-item', { key });
      return result;
    } catch (error) {
      console.error('Error removing from storage:', error);
      return false;
    }
  }

  static async clear() {
    try {
      const result = await window.electron.ipcRenderer.invoke('db-clear', {});
      return result;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  }

  static async getAllKeys() {
    try {
      const keys = await window.electron.ipcRenderer.invoke('db-get-all-keys', {});
      return keys;
    } catch (error) {
      console.error('Error getting all keys:', error);
      return [];
    }
  }
}
