import express from 'express';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import cors from 'cors';

import authRoutes from './routes/auth/auth.js';     // contient /register et /login
import userRoutes from './routes/user/user.js';     // routes protégées
import todosRoutes from './routes/todos/todos.js';  // routes protégées
import notFound from './middleware/notFound.js';
import auth from './middleware/auth.js';            // middleware JWT

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ Routes publiques (pas de middleware auth)
app.use('/api', authRoutes);

// ✅ Routes protégées (middleware auth appliqué uniquement ici)
app.use('/api/user', auth, userRoutes);
app.use('/api/todos', auth, todosRoutes);

// Middleware 404
app.use(notFound);

// Middleware erreurs
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ msg: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});