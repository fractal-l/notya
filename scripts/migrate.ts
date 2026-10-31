import { Database } from "bun:sqlite";
import { SQL } from "bun";

async function migrate() {
  // Open existing SQLite database
  const sqlite = new Database("./data/app.sqlite", {
    readonly: true,
  });

  // Connect to MySQL
  const mysql = new SQL(process.env.MYSQL_URL!, { allowPublicKeyRetrieval: true });

  try {
    // Create MySQL table
    await mysql`
      CREATE TABLE IF NOT EXISTS actions (
        action VARCHAR(255) PRIMARY KEY,
        count BIGINT UNSIGNED NOT NULL DEFAULT 0
      )
    `;

    // Read SQLite data
    const rows = sqlite.query("SELECT action, count FROM actions").all() as { action: string; count: number }[];

    console.log(`Found ${rows.length} records`);

    // Copy records inside a transaction
    await mysql.begin(async (tx) => {
      for (const row of rows) {
        await tx`
          INSERT INTO actions (action, count)
          VALUES (${row.action}, ${row.count})
          ON DUPLICATE KEY UPDATE count = VALUES(count)
        `;
      }
    });

    // Verify migration
    const result = await mysql`
      SELECT COUNT(*) AS total FROM actions
    `;

    console.log("Migration completed!");
    console.log("SQLite records:", rows.length);
    console.log("MySQL records:", result[0].total);
  } finally {
    sqlite.close();
    await mysql.close();
  }
}

migrate().catch(console.error);
