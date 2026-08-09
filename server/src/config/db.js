const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const dbFilePath = path.join(__dirname, 'mockDb.json');

let isConnected = false;
let mockMemoryDb = {
  users: [],
  startupProfiles: [],
  investorProfiles: [],
  investorRequirements: [],
  applications: [],
  aiReports: [],
  aiRoadmaps: [],
  notifications: []
};

const loadMockDb = () => {
  try {
    if (fs.existsSync(dbFilePath)) {
      const data = fs.readFileSync(dbFilePath, 'utf8');
      const parsed = JSON.parse(data);
      Object.assign(mockMemoryDb, parsed);
      console.log(`[Database] Loaded mock memory database from persistence: ${mockMemoryDb.users.length} users`);
    }
  } catch (err) {
    console.error('[Database] Failed to load mockDb.json:', err.message);
  }
};

const saveMockDb = () => {
  try {
    fs.writeFileSync(dbFilePath, JSON.stringify(mockMemoryDb, null, 2), 'utf8');
  } catch (err) {
    console.error('[Database] Failed to save mockDb.json:', err.message);
  }
};

// Check if a value is a plain object or array that should be proxied
const shouldProxy = (val) => {
  if (typeof val !== 'object' || val === null) return false;
  if (val instanceof Date) return false;
  if (val._isProxy) return false;
  const proto = Object.getPrototypeOf(val);
  return proto === Object.prototype || proto === Array.prototype || proto === null;
};

// Create a deep proxy tracker to auto-save to file on modifications
const makeDeepProxy = (o) => {
  o._isProxy = true;
  for (let key in o) {
    if (shouldProxy(o[key])) {
      o[key] = makeDeepProxy(o[key]);
    }
  }
  return new Proxy(o, {
    set(target, prop, value) {
      if (shouldProxy(value)) {
        value = makeDeepProxy(value);
      }
      target[prop] = value;
      saveMockDb();
      return true;
    },
    deleteProperty(target, prop) {
      delete target[prop];
      saveMockDb();
      return true;
    }
  });
};

loadMockDb();
const proxiedDb = makeDeepProxy(mockMemoryDb);

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/forgefund', {
      serverSelectionTimeoutMS: 2000
    });
    isConnected = true;
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`[Database] Local MongoDB daemon connection failed: ${error.message}`);
    console.log('[Database] Falling back to high-performance local file persistence layer.');
    isConnected = false;
  }
};

const getIsConnected = () => isConnected;
const getMockDb = () => proxiedDb;

module.exports = { connectDB, getIsConnected, getMockDb };
