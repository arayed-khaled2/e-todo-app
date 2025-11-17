import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import pool from "../../config/db.js";

dotenv.config();

const router = express.Router();

router.post("/register", async (req, res) => {
  const { firstname, name, email, password } = req.body;

  try {
    const [existing] = await pool.query("SELECT * FROM user WHERE email = ?", [email]);
    if (existing.length > 0) {
      return res.status(400).json({ msg: "Email déjà utilisé" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      "INSERT INTO user (firstname, name, email, password) VALUES (?, ?, ?, ?)",
      [firstname, name, email, hashedPassword]
    );

    res.json({ msg: "Utilisateur créé avec succès", id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur" });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await pool.query("SELECT * FROM user WHERE email = ?", [email]);
    const user = rows[0];

    if (!user) {
      return res.status(400).json({ msg: "Utilisateur non trouvé" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Mot de passe incorrect" });
    }

    const payload = { id: user.id, email: user.email };
    const token = jwt.sign(payload, process.env.SECRET, { expiresIn: "1h" });

    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur" });
  }
});

export default router;