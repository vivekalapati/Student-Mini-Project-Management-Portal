require('dotenv').config();

let db = null;

async function connectDb() {
  const type = (process.env.DB_TYPE || 'memory').toLowerCase();

  if (type === 'mongodb' && process.env.MONGODB_URI) {
    try {
      const mongoDb = require('./mongoDb');
      await mongoDb.connect(process.env.MONGODB_URI);
      db = mongoDb;
      return;
    } catch (err) {
      console.warn('⚠️  MongoDB connection failed, falling back to in-memory DB:', err.message);
    }
  }

  if (type === 'mysql') {
    try {
      const sqlDb = require('./sqlDb');
      await sqlDb.connect('mysql', {
        host: process.env.MYSQL_HOST || 'localhost',
        port: parseInt(process.env.MYSQL_PORT) || 3306,
        user: process.env.MYSQL_USER || 'root',
        password: process.env.MYSQL_PASSWORD || '',
        database: process.env.MYSQL_DATABASE || 'student_portal',
      });
      db = sqlDb;
      return;
    } catch (err) {
      console.warn('⚠️  MySQL connection failed, falling back to in-memory DB:', err.message);
    }
  }

  if (type === 'postgres') {
    try {
      const sqlDb = require('./sqlDb');
      await sqlDb.connect('postgres', {
        host: process.env.PG_HOST || 'localhost',
        port: parseInt(process.env.PG_PORT) || 5432,
        user: process.env.PG_USER || 'postgres',
        password: process.env.PG_PASSWORD || '',
        database: process.env.PG_DATABASE || 'student_portal',
      });
      db = sqlDb;
      return;
    } catch (err) {
      console.warn('⚠️  PostgreSQL connection failed, falling back to in-memory DB:', err.message);
    }
  }

  // Default: in-memory
  const inMemoryDb = require('./inMemoryDb');
  inMemoryDb.seed();
  db = inMemoryDb;
  console.log('✅  Using in-memory database (no external DB required)');
}

function getDb() {
  if (!db) throw new Error('Database not initialised — call connectDb() first');
  return db;
}

module.exports = { connectDb, getDb };
