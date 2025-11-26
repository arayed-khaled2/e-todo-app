import express from 'express';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import cors from 'cors';

import authRoutes from './routes/auth/auth.js';
import userRoutes from './routes/user/user.js';
import todosRoutes from './routes/todos/todos.js';
import dashboardRoutes from "./routes/dashboard/dashboard.js";
import forgotPasswordRoutes from "./routes/auth/forgot-password.js";
import resetPasswordRoutes from "./routes/auth/reset-password.js";
import notFound from './middleware/notFound.js';
import auth from './middleware/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use("/api/auth/forgot-password", forgotPasswordRoutes);
app.use("/api/auth/reset-password", resetPasswordRoutes);
app.use('/api/user', auth, userRoutes);
app.use('/api/todos', auth, todosRoutes);
app.use('/api/dashboard', auth, dashboardRoutes);

app.use(notFound);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ msg: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});