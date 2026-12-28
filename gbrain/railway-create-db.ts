// GBRAIN_CREATE_DATABASE=true: create GBrain's database on a Postgres it shares with another app (the
// Paperclip + GBrain template). Does nothing when the database is already there.
import postgres from "#postgres";

const url = new URL(process.env.GBRAIN_DATABASE_URL!);
const name = decodeURIComponent(url.pathname.slice(1));
url.pathname = "/postgres";
for (let i = 1; ; i++) {
  const sql = postgres(url.toString(), { max: 1, connect_timeout: 5, onnotice: () => {} });
  try {
    const found = await sql`SELECT 1 FROM pg_database WHERE datname = ${name}`;
    if (!found.length) {
      await sql`CREATE DATABASE ${sql(name)}`;
      console.log(`[railway] created the database "${name}"`);
    }
    process.exit(0);
  } catch (e: any) {
    if (e.code === "42P04") process.exit(0); // created by someone else in the meantime
    if (i === 30) {
      console.error(`[railway] could not create the database "${name}": ${e.message}`);
      process.exit(1);
    }
    await new Promise((r) => setTimeout(r, 2000)); // Postgres is still starting
  } finally {
    await sql.end({ timeout: 1 }).catch(() => {});
  }
}
