import express from "express";
import pool from "../../config/db.js";
import crypto from "crypto";
import nodemailer from "nodemailer";

const router = express.Router();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

router.post("/", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ msg: "Email requis" });

    const [rows] = await pool.query("SELECT * FROM user WHERE email = ?", [email]);
    if (!rows.length) {
      return res.json({ msg: "Si l'email existe, un lien a été envoyé." });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    const expires = new Date(Date.now() + 3600000);
    const formattedExpires = expires.toISOString().slice(0, 19).replace("T", " ");

    await pool.query(
      "UPDATE user SET reset_token = ?, reset_expires = ? WHERE email = ?",
      [resetToken, formattedExpires, email]
    );

    const resetLink = `http://localhost:3000/reset-password?token=${resetToken}`;
    await transporter.sendMail({
      from: '"E-Todo" <no-reply@etodo.com>',
      to: email,
      subject: "Réinitialisation de votre mot de passe",
      html: `
        <p>Bonjour,</p>
        <p>Vous avez demandé à réinitialiser votre mot de passe.</p>
        <p>Cliquez sur ce lien pour le faire :</p>
        <a href="${resetLink}">${resetLink}</a>
        <p>Ce lien expire dans 1 heure.</p>
      `,
    });

    res.json({ msg: "Si l'email existe, un lien a été envoyé." });
  } catch (err) {
    console.error("Erreur forgot-password:", err);
    res.status(500).json({ msg: "Erreur serveur" });
  }
});

export default router;