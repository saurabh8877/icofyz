
import 'dotenv/config';
import mysql from 'mysql2/promise';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const required = [
  'DB_HOST',
  'DB_PORT',
  'DB_NAME',
  'DB_USER',
  'DB_PASSWORD'
];

const missing = required.filter(
  key => process.env[key] === undefined
);

if (missing.length > 0) {
  throw new Error(
    `Missing database variables: ${missing.join(', ')}`
  );
}

const {
  DB_HOST,
  DB_PORT,
  DB_NAME,
  DB_USER,
  DB_PASSWORD
} = process.env;

const port = Number(DB_PORT);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('Invalid DB_PORT');
}

const isLocal = [
  'localhost',
  '127.0.0.1',
  '::1'
].includes(DB_HOST);

const dbName = `\`${DB_NAME.replace(/`/g, '``')}\``;

const here = path.dirname(fileURLToPath(import.meta.url));

let connection;

async function setupDatabase() {
  try {
    console.log('Connecting to MySQL...');

    // Connect without selecting a database first.
    const server = await mysql.createConnection({
      host: DB_HOST,
      port,
      user: DB_USER,
      password: DB_PASSWORD,
      charset: 'utf8mb4',
      ...(isLocal
        ? { allowPublicKeyRetrieval: true }
        : { ssl: { rejectUnauthorized: true } })
    });

    try {
      console.log('Creating database if required...');

      await server.query(`
        CREATE DATABASE IF NOT EXISTS ${dbName}
        CHARACTER SET utf8mb4
        COLLATE utf8mb4_unicode_ci
      `);
    } finally {
      await server.end();
    }

    console.log('Database is ready.');

    // Connect to the selected database.
    connection = await mysql.createConnection({
      host: DB_HOST,
      port,
      user: DB_USER,
      password: DB_PASSWORD,
      database: DB_NAME,
      charset: 'utf8mb4',
      ...(isLocal
        ? { allowPublicKeyRetrieval: true }
        : { ssl: { rejectUnauthorized: true } })
    });

    console.log('Reading database schema...');

    const schemaPath = path.join(here, 'schema.sql');
    const schema = await fs.readFile(schemaPath, 'utf8');

    const statements = schema
      .split(';')
      .map(statement => statement.trim())
      .filter(statement => statement.length > 0);

    console.log(`Executing ${statements.length} SQL statements...`);

    for (const statement of statements) {
      await connection.query(statement);
    }

    console.log('');
    console.log('================================');
    console.log(' iCoFyz DATABASE SETUP SUCCESS');
    console.log('================================');
    console.log(`Database: ${DB_NAME}`);
    console.log(`Tables created/verified: ${statements.length}`);
    console.log('');

    const [tables] = await connection.query('SHOW TABLES');

    console.log('Available tables:');

    for (const row of tables) {
      console.log(`- ${Object.values(row)[0]}`);
    }

    console.log('');
    console.log('Database setup completed successfully.');

  } catch (error) {
    console.error('');
    console.error('DATABASE SETUP FAILED');
    console.error('Error:', error.message);
    console.error('Code:', error.code || 'UNKNOWN');
    process.exitCode = 1;

  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

await setupDatabase();
