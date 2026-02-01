import Config from 'react-native-config'; // Replaces process.env for CLI
import databaseService from './dataBasesService'; // Using your specific filename

// IDs pulled from your .env file
const dbId = Config.APPWRITE_DB_ID;
const colId = Config.APPWRITE_COL_NOTES_ID;

const noteService = {
  // Get Notes
  async getNotes() {
    try {
      // Calls the listDocuments method we translated earlier
      const response = await databaseService.listDocuments();
      
      // If the database service returned an error object
      if (response.error) {
        return { error: response.error };
      }

      // Return just the data (the array of note documents)
      return { data: response.data }; 
    } catch (error) {
      console.error('Note Service Fetch Error:', error.message);
      return { error: error.message };
    }
  },
};

export default noteService;