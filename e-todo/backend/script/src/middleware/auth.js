import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

function auth(req, res, next) {
  const authHeader = req.header('Authorization');
  const token = authHeader?.split(' ')[1]; // format: "Bearer <token>"

  if (!token) {
    return res.status(401).json({ msg: 'Aucun token, accès refusé.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET);
    req.user = decoded.user;
    next();
  } catch (err) {
    return res.status(401).json({ msg: 'Token invalide.' });
  }
}

export default auth;