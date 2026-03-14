import app from "./app";
import { initDb } from "./config/db";

const PORT = process.env.PORT || 3000;

const start = async () => {
  try {
    await initDb();
    console.log("Database initialized");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to initialize database", err);
    process.exit(1);
  }
};

start();
