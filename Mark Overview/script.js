const Database = require("better-sqlite3");
const localDB = new Database("./local.db");

localDB.exec(
  "CREATE TABLE IF NOT EXISTS subjects (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, description TEXT, sub_subject_ids LIST, super_subject_id INTEGER)",
);
