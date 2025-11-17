import express from 'express';
import auth from '../../middleware/auth.js';
import pool from '../../config/db.js';
import queries from './user.query.js';
import bcrypt from 'bcryptjs';

const router = express.Router();

router.get('/user', auth, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const [rows] = await pool.query(queries.findById, [userId]);

    if (!rows.length) {
      return res.status(404).json({ msg: 'Utilisateur non trouvé' });
    }

    const user = rows[0];

    res.json({
      id: user.id,
      email: user.email,
      firstname: user.firstname,
      name: user.name,
      created_at: user.created_at
    });
  } catch (err) {
    next(err);
  }
});

router.get('/user/todos', auth, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const [rows] = await pool.query('SELECT * FROM todo WHERE user_id = ?', [userId]);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.get('/users/:identifier', auth, async (req, res, next) => {
  try {
    const idOrEmail = req.params.identifier;
    let rows;

    if (idOrEmail.includes('@')) {
      [rows] = await pool.query(queries.findByEmail, [idOrEmail]);
    } else {
      [rows] = await pool.query(queries.findById, [idOrEmail]);
    }

    if (!rows.length) {
      return res.status(404).json({ msg: 'Utilisateur non trouvé' });
    }

    const user = rows[0];
    res.json({
      id: user.id,
      email: user.email,
      firstname: user.firstname,
      name: user.name,
      created_at: user.created_at
    });
  } catch (err) {
    next(err);
  }
});

router.put('/users/:id', auth, async (req, res, next) => {
  try {
    const id = req.params.id;
    const { email, password, firstname, name } = req.body;

    if (!email || !password || !firstname || !name) {
      return res.status(400).json({ msg: 'Paramètres manquants' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    await pool.query(queries.updateById, [email, hashed, firstname, name, id]);
    const [rows] = await pool.query(queries.findById, [id]);

    if (!rows.length) {
      return res.status(404).json({ msg: 'Utilisateur non trouvé' });
    }

    const user = rows[0];
    res.json({
      id: user.id,
      email: user.email,
      firstname: user.firstname,
      name: user.name,
      created_at: user.created_at
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/users/:id', auth, async (req, res, next) => {
  try {
    const id = req.params.id;
    const [result] = await pool.query(queries.deleteById, [id]);

    if (!result.affectedRows) {
      return res.status(404).json({ msg: 'Utilisateur non trouvé' });
    }

    res.json({ msg: `Utilisateur ${id} supprimé avec succès` });
  } catch (err) {
    next(err);
  }
});

export default router;