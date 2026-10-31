import { SQL } from "bun";

export class DataManager {
  public readonly db: SQL;

  constructor(url = process.env.MYSQL_URL) {
    if (!url) {
      throw new Error("MYSQL_URL environment variable is required");
    }

    this.db = new SQL(url);

    void this.initialize();
  }

  private async initialize(): Promise<void> {
    await this.db`
      CREATE TABLE IF NOT EXISTS actions (
        action VARCHAR(255) PRIMARY KEY NOT NULL,
        count BIGINT UNSIGNED NOT NULL DEFAULT 0
      ) ENGINE=InnoDB
    `;
  }

  async getCount(action: string): Promise<number> {
    const rows = await this.db`
      SELECT count
      FROM actions
      WHERE action = ${action}
    `;

    return Number(rows[0]?.count ?? 0);
  }

  async increment(action: string): Promise<number> {
    const rows = await this.db`
      INSERT INTO actions (action, count)
      VALUES (${action}, 1)
      ON DUPLICATE KEY UPDATE count = count + 1
      RETURNING count
    `;

    return Number(rows[0].count);
  }

  async close(): Promise<void> {
    await this.db.close();
  }
}

export const dataManager = new DataManager();
