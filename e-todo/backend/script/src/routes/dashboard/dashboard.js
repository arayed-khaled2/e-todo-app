import express from 'express';
import pool from '../../config/db.js';
import queries from './dashboard.query.js';

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const userId = req.user?.id || null;

    const [totalRows] = await pool.query(queries.countAllTodos);
    const totalTodos = totalRows[0]?.total ?? 0;

    const [statusRows] = await pool.query(queries.countTodosByStatus);
    const byStatus = {};
    statusRows.forEach(r => { byStatus[r.status] = r.count; });

    let userStats = null;
    if (userId) {
      const [uTotalRows] = await pool.query(queries.countUserTodos, [userId]);
      const userTotal = uTotalRows[0]?.total ?? 0;
      const [uStatusRows] = await pool.query(queries.todosByUserAndStatus, [userId]);
      const userByStatus = {};
      uStatusRows.forEach(r => { userByStatus[r.status] = r.count; });

      const [overdueRows] = await pool.query(queries.overdueTodosUser, [userId]);

      userStats = {
        total: userTotal,
        byStatus: userByStatus,
        overdue: overdueRows.length
      };
    }

    res.json({ totalTodos, byStatus, user: userStats });
  } catch (err) {
    next(err);
  }
});

router.get('/upcoming', async (req, res, next) => {
  try {
    const days = Math.max(1, parseInt(req.query.days, 10) || 7);
    const limit = Math.max(1, parseInt(req.query.limit, 10) || 10);
    const [rows] = await pool.query(queries.upcomingTodos, [days, limit]);
    res.json(rows);
  } catch (err) { next(err); }
});

router.get('/recent', async (req, res, next) => {
  try {
    const limit = Math.max(1, parseInt(req.query.limit, 10) || 10);
    const [rows] = await pool.query(queries.recentTodos, [limit]);
    res.json(rows);
  } catch (err) { next(err); }
});

export default router;