const { Client } = require('pg');
const fs = require('fs');

async function runSQLFile() {
  // 1. Connect to PostgreSQL
  const client = new Client({
    user: 'postgres',
    host: 'localhost',
    database: 'uniquiz',
    password: 'altasicurezza',
    port: 5432,
  });

  await client.connect();

  // 2. Read SQL file
  const sql = fs.readFileSync('tables.sql', 'utf8');

  try {
    // 3. Execute SQL
    await client.query(sql);
    console.log('Tables created successfully!');
  } catch (err) {
    console.error('Error executing SQL:', err);
  } finally {
    await client.end();
  }
}

runSQLFile();
