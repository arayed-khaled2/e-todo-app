import express from 'express';
import auth from '../../middleware/auth.js';
import pool from '../../config/db.js';
import queries from './todos.query.js';

const router = express.Router();

router.get('/todos', auth, async (req, res, next) => {
  try {
    const [rows] = await pool.query(queries.findAll);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.get('/todos/:id', auth, async (req, res, next) => {
  try {
    const [rows] = await pool.query(queries.findById, [req.params.id]);
    if (!rows.length) return res.status(404).json({ msg: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.post('/todos', auth, async (req, res, next) => {
  try {
    const { title, description, due_time, user_id, status = 'todo' } = req.body;
    if (!title || !description || !due_time || !user_id) {
      return res.status(400).json({ msg: 'Bad parameter' });
    }

    const [result] = await pool.query(queries.create, [title, description, due_time, status, user_id]);
    const [rows] = await pool.query(queries.findById, [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.put('/todos/:id', auth, async (req, res, next) => {
  try {
    const { title, description, due_time, user_id, status } = req.body;
    if (!title || !description || !due_time || !user_id || !status) {
      return res.status(400).json({ msg: 'Bad parameter' });
    }

    await pool.query(queries.updateById, [title, description, due_time, status, user_id, req.params.id]);
    const [rows] = await pool.query(queries.findById, [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.delete('/todos/:id', auth, async (req, res, next) => {
  try {
    const [result] = await pool.query(queries.deleteById, [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ msg: 'Not found' });
    res.json({ msg: `Successfully deleted record number: ${req.params.id}` });
  } catch (err) {
    next(err);
  }
});

export default router;