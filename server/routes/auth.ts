import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../db";

const router = express.Router();

router.post("/register", async (req, res) => {
  const { username, displayName, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `insert into users
    (username, display_name, password_hash)
    values ($1,$2,$3)
    returning *`,
    [username, displayName, hashed]
  );

  const user = result.rows[0];

  const token = jwt.sign(
    { id: user.id },
    process.env.JWT_SECRET!,
    { expiresIn: "7d" }
  );

  res.json({ token });
});

export default router;