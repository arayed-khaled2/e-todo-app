const queries = {
  findAll: 'SELECT id, email, password, created_at, firstname, name FROM `user`',
  findById: 'SELECT id, email, password, created_at, firstname, name FROM `user` WHERE id = ?',
  findByEmail: 'SELECT id, email, password, created_at, firstname, name FROM `user` WHERE email = ?',
  updateById: 'UPDATE `user` SET email = ?, password = ?, firstname = ?, name = ? WHERE id = ?',
  deleteById: 'DELETE FROM `user` WHERE id = ?'
};

export default queries;