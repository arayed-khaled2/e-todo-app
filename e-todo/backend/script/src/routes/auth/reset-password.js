import express from "express";
import pool from "../../config/db.js";
import bcrypt from "bcryptjs";

const router = express.Router();

router.post("/", async (req, res, next) => {
    try {
        const { token, password } = req.body;
        if (!token || !password) return res.status(400).json({ msg: "Paramètres manquants" });

        const [rows] = await pool.query(
            "SELECT * FROM user WHERE reset_token = ? AND reset_expires > NOW()",
            [token]
        );
        if (!rows.length) return res.status(400).json({ msg: "Lien invalide ou expiré" });

        const user = rows[0];
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        await pool.query(
            "UPDATE user SET password = ?, reset_token = NULL, reset_expires = NULL WHERE id = ?",
            [hashedPassword, user.id]
        );

        res.json({ msg: "Mot de passe réinitialisé avec succès" });
    } catch (err) {
        next(err);
    }
});

export default router;