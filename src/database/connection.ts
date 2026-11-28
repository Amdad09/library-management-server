import { MongoClient, type Db } from 'mongodb';

import { env } from '../config/env.js';

let client: MongoClient | null = null;
let database: Db | null = null;

export async function connectDatabase(): Promise<void> {
    const mongoClient = new MongoClient(env.MONGODB_URI);

    await mongoClient.connect();

    client = mongoClient;
    database = mongoClient.db(env.MONGODB_DB_NAME);

    await database.command({ ping: 1 });

    console.info('MongoDB connected successfully');
}

export function getDatabase(): Db {
    if (!database) {
        throw new Error('Database is not connected');
    }

    return database;
}

export async function closeDatabase(): Promise<void> {
    if (!client) return;

    await client.close();

    client = null;
    database = null;

    console.info('MongoDB connection closed');
}
