const queries = {
  findAllByUser: "SELECT * FROM todo WHERE user_id = ?",
  findByIdAndUser: "SELECT * FROM todo WHERE id = ? AND user_id = ?",
  create: "INSERT INTO todo (title, description, due_time, status, user_id) VALUES (?, ?, ?, ?, ?)",
  updateByIdAndUser: "UPDATE todo SET title = ?, description = ?, due_time = ?, status = ?, user_id = ? WHERE id = ? AND user_id = ?",
  deleteByIdAndUser: "DELETE FROM todo WHERE id = ? AND user_id = ?"
};

export default queries;