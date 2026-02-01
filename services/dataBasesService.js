import { database } from './appwrite';
import Config from 'react-native-config'; // Import CLI config for easy access to IDs

const databaseService = {
  // Shortcut to IDs from your CLI .env
  dbId: Config.APPWRITE_DB_ID,
  colId: Config.APPWRITE_COL_NOTES_ID,

  // List Documents
  async listDocuments(queries = []) {
    try {
      // Using the IDs directly from config to make calling the function easier
      const response = await database.listDocuments(this.dbId, this.colId, queries);
      return { data: response.documents || [], error: null };
    } catch (error) {
      console.error('Error fetching documents:', error.message);
      return { error: error.message };
    }
  },

  // Create Documents
  async createDocument(data, id = null) {
    try {
      // CLI ID handling: 'null' is fine, ID.unique() is usually handled in notes.js
      return await database.createDocument(this.dbId, this.colId, id || 'unique()', data);
    } catch (error) {
      console.error('Error creating document:', error.message);
      return { error: error.message };
    }
  },

  // Update Document
  async updateDocument(id, data) {
    try {
      return await database.updateDocument(this.dbId, this.colId, id, data);
    } catch (error) {
      console.error('Error updating document:', error.message);
      return { error: error.message };
    }
  },

  // Delete Document
  async deleteDocument(id) {
    try {
      await database.deleteDocument(this.dbId, this.colId, id);
      return { success: true };
    } catch (error) {
      console.error('Error deleting document:', error.message);
      return { error: error.message };
    }
  },
};

export default databaseService;