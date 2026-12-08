const jwt = require('jsonwebtoken');

module.exports = function authGuard(req, res, next) {
  const [type, token] = (req.headers.authorization || '').split(' ');
  if (type !== 'Bearer' || !token) {
    return res.status(401).json({ success: false, message: 'Token missing' });
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET); // throws if invalid/expired
    req.user = { id: payload.id, role: payload.role };
    next();
  } catch {
    res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};
