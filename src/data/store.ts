import { promises as fs } from "node:fs";
import path from "node:path";
import { v4 as uuidv4 } from "uuid";
import { DatabaseShape, FinanceRecord, Role, User } from "../types";

const DB_PATH = path.join(__dirname, "db.json");

async function readDB(): Promise<DatabaseShape> {
  const raw = await fs.readFile(DB_PATH, "utf-8");
  return JSON.parse(raw) as DatabaseShape;
}

async function writeDB(data: DatabaseShape): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export async function getUsers(): Promise<User[]> {
  const db = await readDB();
  return db.users;
}

export async function getUserById(id: string): Promise<User | undefined> {
  const users = await getUsers();
  return users.find((user) => user.id === id);
}

export async function createUser(input: {
  name: string;
  email: string;
  role: Role;
  status?: "active" | "inactive";
}): Promise<User> {
  const db = await readDB();
  const user: User = {
    id: uuidv4(),
    name: input.name,
    email: input.email.toLowerCase(),
    role: input.role,
    status: input.status ?? "active",
    createdAt: new Date().toISOString(),
  };

  db.users.push(user);
  await writeDB(db);
  return user;
}

export async function updateUser(
  id: string,
  input: Partial<Pick<User, "name" | "email" | "role" | "status">>
): Promise<User | undefined> {
  const db = await readDB();
  const index = db.users.findIndex((user) => user.id === id);

  if (index === -1) {
    return undefined;
  }

  const existing = db.users[index];
  db.users[index] = {
    ...existing,
    ...input,
    email: input.email ? input.email.toLowerCase() : existing.email,
  };

  await writeDB(db);
  return db.users[index];
}

export async function getRecords(): Promise<FinanceRecord[]> {
  const db = await readDB();
  return db.records;
}

export async function getRecordById(id: string): Promise<FinanceRecord | undefined> {
  const records = await getRecords();
  return records.find((record) => record.id === id);
}

export async function createRecord(input: Omit<FinanceRecord, "id" | "createdAt" | "updatedAt">): Promise<FinanceRecord> {
  const db = await readDB();
  const now = new Date().toISOString();
  const record: FinanceRecord = {
    ...input,
    id: uuidv4(),
    createdAt: now,
    updatedAt: now,
  };

  db.records.unshift(record);
  await writeDB(db);
  return record;
}

export async function updateRecord(
  id: string,
  input: Partial<Pick<FinanceRecord, "amount" | "type" | "category" | "date" | "notes">>
): Promise<FinanceRecord | undefined> {
  const db = await readDB();
  const index = db.records.findIndex((record) => record.id === id);

  if (index === -1) {
    return undefined;
  }

  const existing = db.records[index];
  db.records[index] = {
    ...existing,
    ...input,
    updatedAt: new Date().toISOString(),
  };

  await writeDB(db);
  return db.records[index];
}

export async function deleteRecord(id: string): Promise<boolean> {
  const db = await readDB();
  const nextRecords = db.records.filter((record) => record.id !== id);

  if (nextRecords.length === db.records.length) {
    return false;
  }

  db.records = nextRecords;
  await writeDB(db);
  return true;
}
