const { app, setDatabaseReady } = require("./app");
const db = require("./config/database");

const port = Number(process.env.BACKEND_PORT || process.env.PORT || 3000);

async function start() {
  await setDatabaseReady();
  const server = app.listen(port, "0.0.0.0", () => {
    console.log(`StayFix backend listening on port ${port}`);
  });

  async function shutdown() {
    server.close(async () => {
      await db.closeDatabase();
      process.exit(0);
    });
  }

  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}

start().catch((error) => {
  console.error("Failed to start backend:", error);
  process.exit(1);
});