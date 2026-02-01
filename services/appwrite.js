import { Client, Databases, Account } from 'react-native-appwrite';
import { Platform } from 'react-native';
import Config from 'react-native-config';

const config = {
  endpoint: Config.APPWRITE_ENDPOINT,
  projectId: Config.APPWRITE_PROJECT_ID,
  db: Config.APPWRITE_DB_ID,
  col: {
    notes: Config.APPWRITE_COL_NOTES_ID,
  },
};

const client = new Client()
  .setEndpoint(config.endpoint)
  .setProject(config.projectId);

switch (Platform.OS) {
//   case 'ios':
//     client.setPlatform(Config.APPWRITE_BUNDLE_ID);
//     break;
  case 'android':
    client.setPlatform(Config.APPWRITE_PACKAGE_NAME);
    break;
}

const database = new Databases(client);
const account = new Account(client);

export { database, config, client, account };