import express from 'express';
import pool from '../../config/db.js';
import auth from '../../middleware/auth.js';
import queries from './dashboard.query.js';

const router = express.Router();

router.get("/user/todos", auth, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const [rows] = await pool.query(
      "SELECT id, title, description, status, due_time, created_at FROM todo WHERE user_id = ? ORDER BY due_time ASC",
      [userId]
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.post("/todos", auth, async (req, res, next) => {
  try {
    const { title, description, due_time, status } = req.body;
    const userId = req.user.id;

    if (!title || !description || !due_time || !status) {
      return res.status(400).json({ msg: "Paramètres manquants" });
    }

    const [result] = await pool.query(
      "INSERT INTO todo (title, description, due_time, status, user_id) VALUES (?, ?, ?, ?, ?)",
      [title, description, due_time, status, userId]
    );

    res.json({ id: result.insertId, msg: "Todo créée avec succès" });
  } catch (err) {
    next(err);
  }
});

router.put("/todos/:id", auth, async (req, res, next) => {
  try {
    const { status } = req.body;
    const todoId = req.params.id;
    const userId = req.user.id;

    const [result] = await pool.query(
      "UPDATE todo SET status = ? WHERE id = ? AND user_id = ?",
      [status, todoId, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ msg: "Todo non trouvée" });
    }

    res.json({ msg: "Todo mise à jour" });
  } catch (err) {
    next(err);
  }
});

router.delete("/todos/:id", auth, async (req, res, next) => {
  try {
    const todoId = req.params.id;
    const userId = req.user.id;

    const [result] = await pool.query(
      "DELETE FROM todo WHERE id = ? AND user_id = ?",
      [todoId, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ msg: "Todo non trouvée" });
    }

    res.json({ msg: "Todo supprimée" });
  } catch (err) {
    next(err);
  }
});

export default router;