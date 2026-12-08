import path from "node:path";

import { SQL } from "bun";
import { Database } from "bun:sqlite";

async function migrate(): Promise<void> {
  const url = process.env.MYSQL_URL;

  if (!url) {
    throw new Error("MYSQL_URL environment variable is required");
  }

  const sqlite = new Database(path.join(import.meta.dir, "../data/app.sqlite"), { "readonly": true });

  try {
    const mysql = new SQL(url);

    try {
      await mysql`
        CREATE TABLE IF NOT EXISTS actions (
          action VARCHAR(255) PRIMARY KEY,
          count BIGINT UNSIGNED NOT NULL DEFAULT 0
        )
      `;

      const rows = sqlite.query("SELECT action, count FROM actions").all() as { "action": string; "count": number }[];

      console.log(`Found ${rows.length} records`);

      await mysql.begin(async tx => {
        for (const row of rows) {
          await tx`
            INSERT INTO actions (action, count)
            VALUES (${row.action}, ${row.count})
            ON DUPLICATE KEY UPDATE count = ${row.count}
          `;
        }
      });

      const result = await mysql`
        SELECT COUNT(*) AS total FROM actions
      `;

      console.log("Migration completed!");
      console.log("SQLite records:", rows.length);
      console.log("MySQL records:", result[0].total);
    } finally {
      await mysql.close();
    }
  } finally {
    sqlite.close();
  }
}

migrate().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
