// A small table store. Uses MySQL when it is connected, otherwise a JSON file
// in server/storage that starts as a copy of the seed data.
const fs = require('fs');
const path = require('path');
const { getPool } = require('../config/mysql');

const STORAGE_DIR = path.join(__dirname, '../storage');

// Vercel has no lasting disk, so without MySQL nothing can be saved there
const canSave = () => Boolean(getPool()) || !process.env.VERCEL;

// `columns` must include id. `jsonColumns` hold arrays and are stored as JSON text in MySQL.
function createStore({ table, columns, jsonColumns = [], orderBy, seed }) {
  const file = path.join(STORAGE_DIR, `${table}.json`);

  const readFile = () => (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : seed.map((row) => ({ ...row })));

  // Write to a temporary file first, so a crash cannot leave a half-written store
  const writeFile = (rows) => {
    fs.mkdirSync(STORAGE_DIR, { recursive: true });
    fs.writeFileSync(`${file}.tmp`, JSON.stringify(rows, null, 2));
    fs.renameSync(`${file}.tmp`, file);
  };

  const toSql = (row, column) => (jsonColumns.includes(column) ? JSON.stringify(row[column] || []) : row[column] ?? null);
  const fromSql = (row) => {
    const result = { ...row };
    for (const column of jsonColumns) result[column] = JSON.parse(row[column] || '[]');
    return result;
  };

  const list = async () => {
    const pool = getPool();
    if (!pool) return readFile();
    const [rows] = await pool.query(`SELECT ${columns.join(', ')} FROM ${table} ORDER BY ${orderBy}`);
    return rows.map(fromSql);
  };

  const find = async (id) => (await list()).find((row) => row.id === id);

  const create = async (row) => {
    const pool = getPool();
    if (!pool) return writeFile([row, ...readFile()]);
    await pool.query(
      `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${columns.map(() => '?').join(', ')})`,
      columns.map((column) => toSql(row, column))
    );
  };

  const update = async (id, changes) => {
    const pool = getPool();
    if (!pool) return writeFile(readFile().map((row) => (row.id === id ? { ...row, ...changes } : row)));
    const changed = columns.filter((column) => column !== 'id' && column in changes);
    await pool.query(
      `UPDATE ${table} SET ${changed.map((column) => `${column} = ?`).join(', ')} WHERE id = ?`,
      [...changed.map((column) => toSql(changes, column)), id]
    );
  };

  const remove = async (id) => {
    const pool = getPool();
    if (!pool) return writeFile(readFile().filter((row) => row.id !== id));
    await pool.query(`DELETE FROM ${table} WHERE id = ?`, [id]);
  };

  return { list, find, create, update, remove };
}

module.exports = { canSave, createStore };
