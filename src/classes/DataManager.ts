import { Database } from "bun:sqlite";
import { mkdirSync } from "node:fs";

export class DataManager {
  public readonly db: Database;

  constructor(filename = "./data/app.sqlite") {
    mkdirSync("./data", { recursive: true });

    this.db = new Database(filename);

    this.db.run("PRAGMA journal_mode = WAL;");
    this.db.run("PRAGMA foreign_keys = ON;");

    this.db.run(`
      CREATE TABLE IF NOT EXISTS actions (
        action TEXT PRIMARY KEY NOT NULL,
        count INTEGER NOT NULL DEFAULT 0
      );
    `);
  }

  getCount(action: string): number {
    const row = this.db.query("SELECT count FROM actions WHERE action = ?").get(action) as { count: number } | null;

    return row?.count ?? 0;
  }

  increment(action: string): number {
    const row = this.db
      .query(
        `
        INSERT INTO actions (action, count)
        VALUES (?, 1)
        ON CONFLICT(action)
        DO UPDATE SET count = count + 1
        RETURNING count
      `,
      )
      .get(action) as { count: number };

    return row.count;
  }

  close(): void {
    this.db.close();
  }
}

export const dataManager = new DataManager();
