
import { hashPassword } from "../src/utils/password.js";

const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;

if (!email || !password) {
  console.error("ADMIN_EMAIL and ADMIN_PASSWORD are required.");
  process.exit(1);
}

if (password.length < 12) {
  console.error("Password must be at least 12 characters.");
  process.exit(1);
}

const passwordHash = await hashPassword(password);

console.log("Admin account details:");
console.log("Email:", email);
console.log("Password hash:", passwordHash);
console.log("Copy this hash for the next database insertion step.");
