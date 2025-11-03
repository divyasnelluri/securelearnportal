import { hashPassword } from "./auth";
import { storage } from "./storage";

async function seedAdmin() {
  try {
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@codelearn.com";
    const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
    const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH;

    if (!ADMIN_PASSWORD_HASH) {
      console.log("\n⚠️  No ADMIN_PASSWORD_HASH environment variable found.");
      console.log("\nTo create an admin account, generate a password hash:");
      console.log("  1. Run: node -e \"const bcrypt = require('bcrypt'); bcrypt.hash('your-password', 12).then(console.log);\"");
      console.log("  2. Set ADMIN_PASSWORD_HASH in your environment variables");
      console.log("  3. Run this script again\n");
      return;
    }

    const existingAdmin = await storage.getUserByEmail(ADMIN_EMAIL);
    if (existingAdmin) {
      console.log(`✓ Admin user already exists: ${ADMIN_EMAIL}`);
      return;
    }

    const admin = await storage.createUser({
      email: ADMIN_EMAIL,
      username: ADMIN_USERNAME,
      passwordHash: ADMIN_PASSWORD_HASH,
    });

    await storage.updateUser(admin.id, { role: "admin" });

    console.log(`✓ Admin user created successfully: ${ADMIN_EMAIL}`);
    console.log(`  Username: ${ADMIN_USERNAME}`);
    console.log(`  Role: admin\n`);
  } catch (error) {
    console.error("Error creating admin user:", error);
    throw error;
  }
}

seedAdmin()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
