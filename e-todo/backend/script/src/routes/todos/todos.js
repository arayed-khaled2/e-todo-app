import express from 'express';
import auth from '../../middleware/auth.js';
import pool from '../../config/db.js';
import queries from './todos.query.js';

const router = express.Router();

router.get('/', auth, async (req, res, next) => {
  try {
    const [rows] = await pool.query(queries.findAllByUser, [req.user.id]);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', auth, async (req, res, next) => {
  try {
    const [rows] = await pool.query(queries.findByIdAndUser, [req.params.id, req.user.id]);
    if (!rows.length) return res.status(404).json({ msg: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.post('/', auth, async (req, res, next) => {
  try {
    const { title, description, due_time, status = 'todo' } = req.body;
    const user_id = req.user.id;

    if (!title || !description || !due_time) {
      return res.status(400).json({ msg: 'Bad parameter' });
    }

    const [result] = await pool.query(queries.create, [title, description, due_time, status, user_id]);
    const [rows] = await pool.query(queries.findByIdAndUser, [result.insertId, user_id]);
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', auth, async (req, res, next) => {
  try {
    const { title, description, due_time, status } = req.body;
    const user_id = req.user.id;

    if (!title || !description || !due_time || !status) {
      return res.status(400).json({ msg: 'Bad parameter' });
    }

    await pool.query(queries.updateByIdAndUser, [title, description, due_time, status, user_id, req.params.id]);
    const [rows] = await pool.query(queries.findByIdAndUser, [req.params.id, user_id]);
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', auth, async (req, res, next) => {
  try {
    const [result] = await pool.query(queries.deleteByIdAndUser, [req.params.id, req.user.id]);
    if (!result.affectedRows) return res.status(404).json({ msg: 'Not found' });
    res.json({ msg: `Successfully deleted record number: ${req.params.id}` });
  } catch (err) {
    next(err);
  }
});

export default router;