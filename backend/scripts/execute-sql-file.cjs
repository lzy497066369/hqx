#!/usr/bin/env node

const fs = require('node:fs');
const path = require('node:path');
const mysql = require('mysql2/promise');

const file = process.argv[2];
if (!file) {
  throw new Error('Usage: node scripts/execute-sql-file.cjs <sql-file>');
}

function loadEnv(filePath) {
  const result = {};
  for (const line of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const index = line.indexOf('=');
    if (index < 1 || line.trim().startsWith('#')) continue;
    result[line.slice(0, index).trim()] = line.slice(index + 1).trim();
  }
  return result;
}

function statements(sql) {
  return sql
    .split(/;\s*(?:\r?\n|$)/u)
    .map((item) => item.trim())
    .filter(Boolean);
}

async function main() {
  const env = { ...loadEnv(path.join(__dirname, '..', '.env')), ...process.env };
  const connection = await mysql.createConnection({
    database: env.DB_DATABASE,
    host: env.DB_HOST,
    password: env.DB_PASSWORD,
    port: Number(env.DB_PORT ?? 3306),
    user: env.DB_USERNAME,
  });
  try {
    const sqlFile = path.resolve(process.cwd(), file);
    const sql = fs.readFileSync(sqlFile, 'utf8');
    await connection.beginTransaction();
    for (const statement of statements(sql)) {
      await connection.query(statement);
    }
    await connection.commit();
    console.log(`Executed ${statements(sql).length} SQL statements.`);
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    await connection.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
