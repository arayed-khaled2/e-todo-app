export default {
    countAllTodos: 'SELECT COUNT(*) AS total FROM todo',
    countTodosByStatus: `SELECT status, COUNT(*) AS count FROM todo GROUP BY status`,
    countUserTodos: 'SELECT COUNT(*) AS total FROM todo WHERE user_id = ?',
    todosByUserAndStatus: `SELECT status, COUNT(*) AS count FROM todo WHERE user_id = ? GROUP BY status`,
    upcomingTodos: `SELECT id, title, description, due_time, status, user_id
                    FROM todo
                    WHERE due_time BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL ? DAY)
                    ORDER BY due_time ASC
                    LIMIT ?`,
    recentTodos: `SELECT id, title, description, due_time, status, user_id, created_at
                  FROM todo
                  ORDER BY created_at DESC
                  LIMIT ?`,
    overdueTodosUser: `SELECT id, title, description, due_time, status
                       FROM todo
                       WHERE user_id = ? AND due_time < NOW() AND status != 'done'
                       ORDER BY due_time ASC`
  };