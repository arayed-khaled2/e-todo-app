export default function notFound(req, res, next) {
  res.status(404).json({ msg: 'Route not found' });
}