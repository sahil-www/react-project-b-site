const conf = {
  appwrite: {
    projectId: import.meta.env.VITE_APPWRITE_PROJECT_ID,
    endpoint: import.meta.env.VITE_APPWRITE_ENDPOINT,
    databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
    collectionOrTableId: import.meta.env.VITE_APPWRITE_COLLECTIONorTABLE_ID,
    bucketId: import.meta.env.VITE_APPWRITE_BUCKET_ID
  }
}

export default conf