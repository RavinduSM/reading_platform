
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DATABASE;

if (!uri) {
  throw new Error("MONGODB_URI is not configured.");
}

if (!dbName) {
  throw new Error("MONGODB_DATABASE is not configured.");
}

interface MongoGlobal {
  mongoClient?: MongoClient;
  mongoClientPromise?: Promise<MongoClient>;
}

const globalForMongo = globalThis as unknown as MongoGlobal;

const client =
  globalForMongo.mongoClient ?? new MongoClient(uri, {
    maxPoolSize: 10,
  });

const clientPromise =
  globalForMongo.mongoClientPromise ?? client.connect();

if (process.env.NODE_ENV !== "production") {
  globalForMongo.mongoClient = client;
  globalForMongo.mongoClientPromise = clientPromise;
}

const db = client.db(dbName);

export async function getDb() {
  await clientPromise;
  return db;
}

export { client, clientPromise, db };
