import initSqlJs, { Database as SqlJsDatabase } from "sql.js";
import fs from "fs";
import path from "path";

const dbPath = path.resolve(process.cwd(), "nimbus_saas_database.db");

export class DatabaseWrapper {
  private db: SqlJsDatabase;

  constructor(db: SqlJsDatabase) {
    this.db = db;
  }

  private save() {
    try {
      const data = this.db.export();
      const buffer = Buffer.from(data);
      fs.writeFileSync(dbPath, buffer);
    } catch (err) {
      console.error("Failed to save database to disk:", err);
    }
  }

  async exec(sql: string): Promise<void> {
    this.db.exec(sql);
    this.save();
  }

  async run(sql: string, params: any[] = []): Promise<{ changes: number; lastID: number }> {
    this.db.run(sql, params);
    const changes = this.db.getRowsModified();
    this.save();
    return { changes, lastID: 0 };
  }

  async get(sql: string, params: any[] = []): Promise<any> {
    const stmt = this.db.prepare(sql, params);
    let row: any = null;
    if (stmt.step()) {
      row = stmt.getAsObject();
    }
    stmt.free();
    return row;
  }

  async all(sql: string, params: any[] = []): Promise<any[]> {
    const stmt = this.db.prepare(sql, params);
    const rows: any[] = [];
    while (stmt.step()) {
      rows.push(stmt.getAsObject());
    }
    stmt.free();
    return rows;
  }
}

let dbInstance: DatabaseWrapper | null = null;

export async function getDatabase(): Promise<DatabaseWrapper> {
  if (!dbInstance) {
    const SQL = await initSqlJs();
    let rawDb: SqlJsDatabase;

    if (fs.existsSync(dbPath)) {
      try {
        const fileBuffer = fs.readFileSync(dbPath);
        rawDb = new SQL.Database(fileBuffer);
      } catch (err) {
        console.warn("Could not read database file, creating fresh database:", err);
        rawDb = new SQL.Database();
      }
    } else {
      rawDb = new SQL.Database();
    }

    dbInstance = new DatabaseWrapper(rawDb);
    await initializeSchema(dbInstance);
  }
  return dbInstance;
}

async function initializeSchema(db: DatabaseWrapper) {
  // Turn on Foreign Key Support
  await db.exec("PRAGMA foreign_keys = ON;");

  // Create User Profiles Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      phone TEXT,
      role TEXT CHECK(role IN ('administrator', 'project_manager', 'crew_member')) NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Create Service Appointments Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS appointments (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      client_name TEXT NOT NULL,
      client_phone TEXT NOT NULL,
      client_email TEXT,
      address TEXT NOT NULL,
      appointment_date TEXT NOT NULL,
      status TEXT CHECK(status IN ('pending', 'confirmed', 'completed', 'cancelled')) DEFAULT 'pending',
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE SET NULL
    );
  `);

  // Create Client Communication Logs Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS communications (
      id TEXT PRIMARY KEY,
      client_name TEXT NOT NULL,
      client_phone TEXT,
      client_email TEXT,
      type TEXT CHECK(type IN ('email', 'call', 'sms', 'in_person')) NOT NULL,
      direction TEXT CHECK(direction IN ('inbound', 'outbound')) NOT NULL,
      message TEXT NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Create Image Metadata Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS images (
      id TEXT PRIMARY KEY,
      appointment_id TEXT,
      url TEXT NOT NULL,
      description TEXT,
      category TEXT CHECK(category IN ('pre_install', 'active_build', 'post_install')) NOT NULL,
      latitude REAL,
      longitude REAL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(appointment_id) REFERENCES appointments(id) ON DELETE CASCADE
    );
  `);
}

export async function seedDatabase() {
  const db = await getDatabase();

  // Check if users already have data to prevent duplicate seeds
  const userCount = await db.get("SELECT COUNT(*) as count FROM users");
  if (userCount && userCount.count > 0) {
    return { status: "already_seeded" };
  }

  // Use a transaction for fast seeding
  await db.exec("BEGIN TRANSACTION;");

  try {
    // 1. Seed Users
    await db.run(
      `INSERT INTO users (id, email, name, phone, role) VALUES (?, ?, ?, ?, ?)`,
      ["usr-1", "dustin@nimbusroofing.com", "Dustin Moore", "214-612-6696", "administrator"]
    );
    await db.run(
      `INSERT INTO users (id, email, name, phone, role) VALUES (?, ?, ?, ?, ?)`,
      ["usr-2", "crew-lead@nimbusroofing.com", "Enrique Gutterson", "214-555-0199", "crew_member"]
    );
    await db.run(
      `INSERT INTO users (id, email, name, phone, role) VALUES (?, ?, ?, ?, ?)`,
      ["usr-3", "estimator@nimbusroofing.com", "Michael Estimator", "214-555-0142", "project_manager"]
    );

    // 2. Seed Service Appointments
    await db.run(
      `INSERT INTO appointments (id, user_id, client_name, client_phone, client_email, address, appointment_date, status, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        "apt-1", 
        "usr-1", 
        "Deborah Harris", 
        "214-555-8942", 
        "deborah.harris@example.com", 
        "7812 Wichita Falls Blvd, McKinney, TX 75071", 
        "2026-06-25 10:00:00", 
        "confirmed", 
        "Premium Owens Corning Duration build with 15% waste factor correction. Validate wind starters."
      ]
    );

    await db.run(
      `INSERT INTO appointments (id, user_id, client_name, client_phone, client_email, address, appointment_date, status, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        "apt-2", 
        "usr-3", 
        "Michael Mannix", 
        "214-555-7083", 
        "michael.mannix@example.com", 
        "1215 Brooklyn Dr, Anna, TX 75409", 
        "2026-06-20 14:30:00", 
        "pending", 
        "Forensic code audit claims. Ice & Water shield compliance verification required."
      ]
    );

    // 3. Seed Communication Logs
    await db.run(
      `INSERT INTO communications (id, client_name, client_phone, client_email, type, direction, message) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        "com-1", 
        "Deborah Harris", 
        "214-555-8942", 
        "deborah.harris@example.com", 
        "call", 
        "inbound", 
        "Deborah requested shingle color transition approval from Driftwood to Onyx Black. Status updated in ledger."
      ]
    );
    await db.run(
      `INSERT INTO communications (id, client_name, client_phone, client_email, type, direction, message) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        "com-2", 
        "Michael Mannix", 
        "214-555-7083", 
        "michael.mannix@example.com", 
        "email", 
        "outbound", 
        "Nimbus sent revised RCV estimate of $56,695.59 with code citations for Anna TX."
      ]
    );

    // 4. Seed Image Metadata
    await db.run(
      `INSERT INTO images (id, appointment_id, url, description, category, latitude, longitude) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        "img-1", 
        "apt-1", 
        "/src/assets/images/nimbus_completed_roof_1781030229901.png", 
        "Completed grey architectural shingle roof showing neat hips and ridges, showcasing premium craftsmanship", 
        "post_install", 
        33.2799938, 
        -96.6148886
      ]
    );
    await db.run(
      `INSERT INTO images (id, appointment_id, url, description, category, latitude, longitude) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        "img-2", 
        "apt-1", 
        "/src/assets/images/nimbus_roof_crew_1781030250059.png", 
        "Active team laying down Owens Corning Duration Flex shingles on custom home build", 
        "active_build", 
        33.2799938, 
        -96.6148886
      ]
    );

    await db.exec("COMMIT;");
    return { status: "seeded_successfully" };
  } catch (error) {
    await db.exec("ROLLBACK;");
    console.error("Failed to seed database:", error);
    throw error;
  }
}
