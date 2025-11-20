import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import pool from "../../config/db.js";

dotenv.config();

const router = express.Router();

router.post("/register", async (req, res, next) => {
  try {
    const { firstname, name, email, password } = req.body;

    if (!firstname || !name || !email || !password) {
      return res.status(400).json({ msg: "Paramètres manquants" });
    }

    const [existing] = await pool.query("SELECT id FROM user WHERE email = ?", [email]);
    if (existing.length) {
      return res.status(400).json({ msg: "Email déjà utilisé" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const [result] = await pool.query(
      "INSERT INTO user (firstname, name, email, password) VALUES (?, ?, ?, ?)",
      [firstname, name, email, hashedPassword]
    );

    const payload = {
      user: {
        id: result.insertId,
        email: email
      }
    };

    const token = jwt.sign(payload, process.env.SECRET, { expiresIn: "1h" });
    res.json({ token });
  } catch (err) {
    next(err);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ msg: "Paramètres manquants" });
    }

    const [rows] = await pool.query("SELECT * FROM user WHERE email = ?", [email]);
    if (!rows.length) {
      return res.status(400).json({ msg: "Utilisateur non trouvé" });
    }

    const user = rows[0];

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Mot de passe incorrect" });
    }

    const payload = {
      user: {
        id: user.id,
        email: user.email
      }
    };

    const token = jwt.sign(payload, process.env.SECRET, { expiresIn: "1h" });
    res.json({ token });
  } catch (err) {
    next(err);
  }
});

export default router;