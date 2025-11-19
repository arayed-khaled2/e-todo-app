import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();


router.post("/register", async (req, res) => {
  const { firstname, name, email, password } = req.body;


  res.json({ msg: "Utilisateur créé avec succès" });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const payload = {
    user: {
      id: 1,
      email: email
    }
  };

  const token = jwt.sign(payload, process.env.SECRET, { expiresIn: "1h" });

  res.json({ token });
});

export default router;