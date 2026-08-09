import bcrypt from "bcryptjs";
import db from "./db.js";

const users = [
  ["Student One", "student1@example.com", "student"],
  ["Student Two", "student2@example.com", "student"],
  ["Campus Responder", "responder@example.com", "responder"]
];

for (const [name,email,role] of users) {
  const exists = db.prepare("SELECT id FROM users WHERE email=?").get(email);
  if (!exists) {
    const hash = await bcrypt.hash("Password123!", 10);
    db.prepare("INSERT INTO users(name,email,password_hash,role,bio) VALUES(?,?,?,?,?)")
      .run(name,email,hash,role, role === "responder" ? "Authorized campus response team." : "Student");
  }
}

const s1 = db.prepare("SELECT id FROM users WHERE email='student1@example.com'").get().id;
const s2 = db.prepare("SELECT id FROM users WHERE email='student2@example.com'").get().id;

const skills = [
  [s1, "Python", "teach", "advanced"],
  [s1, "Physics", "learn", "beginner"],
  [s2, "Physics", "teach", "advanced"],
  [s2, "Python", "learn", "intermediate"]
];

for (const row of skills) {
  const exists = db.prepare("SELECT id FROM skills WHERE user_id=? AND skill=? AND kind=?").get(row[0],row[1],row[2]);
  if (!exists) db.prepare("INSERT INTO skills(user_id,skill,kind,level) VALUES(?,?,?,?)").run(...row);
}

console.log("Seed complete. Password for all demo accounts: Password123!");
