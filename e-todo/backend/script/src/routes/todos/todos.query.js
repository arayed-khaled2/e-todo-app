const queries = {
  findAll: 'SELECT * FROM todo',
  findById: 'SELECT * FROM todo WHERE id = ?',
  findByUserId: 'SELECT * FROM todo WHERE user_id = ?',
  create: 'INSERT INTO todo (title, description, due_time, status, user_id) VALUES (?, ?, ?, ?, ?)',
  updateById: 'UPDATE todo SET title = ?, description = ?, due_time = ?, status = ?, user_id = ? WHERE id = ?',
  deleteById: 'DELETE FROM todo WHERE id = ?'
};

export default queries;