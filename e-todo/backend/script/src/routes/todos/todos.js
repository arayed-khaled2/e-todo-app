import express from "express";
import db from "../../config/db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const userId = req.user.id;
    const [todos] = await db.query(
      "SELECT * FROM todos WHERE user_id = ?",
      [userId]
    );

    res.json(todos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const userId = req.user.id;
    const id = req.params.id;

    const [rows] = await db.query(
      "SELECT * FROM todos WHERE id = ? AND user_id = ?",
      [id, userId]
    );

    if (rows.length === 0) return res.status(404).json({ msg: "Todo not found" });

    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const userId = req.user.id;
    const { title, description, due_time, status } = req.body;

    if (!title || !description || !due_time)
      return res.status(400).json({ msg: "Missing fields" });

    const [result] = await db.query(
      "INSERT INTO todos (title, description, due_time, status, user_id) VALUES (?, ?, ?, ?, ?)",
      [title, description, due_time, status, userId]
    );

    res.status(201).json({ id: result.insertId, title, description, due_time, status });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Internal server error" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const userId = req.user.id;
    const id = req.params.id;
    const { title, description, due_time, status } = req.body;

    const [result] = await db.query(
      `
      UPDATE todos
      SET title = COALESCE(?, title),
          description = COALESCE(?, description),
          due_time = COALESCE(?, due_time),
          status = COALESCE(?, status)
      WHERE id = ? AND user_id = ?
    `,
      [title, description, due_time, status, id, userId]
    );

    if (result.affectedRows === 0)
      return res.status(404).json({ msg: "Todo not found" });

    res.json({ msg: "Updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Internal server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const userId = req.user.id;
    const id = req.params.id;

    const [result] = await db.query(
      "DELETE FROM todos WHERE id = ? AND user_id = ?",
      [id, userId]
    );

    if (result.affectedRows === 0)
      return res.status(404).json({ msg: "Todo not found" });

    res.json({ msg: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Internal server error" });
  }
});

export default router;