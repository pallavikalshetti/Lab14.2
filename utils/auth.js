const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET;
const expiration = '2h';

module.exports = {
  authMiddleware: function (req, res, next) {
    let token = req.body.token || req.query.token || req.headers.authorization;

    if (req.headers.authorization) {
      token = req.headers.authorization.split(' ').pop().trim();
    }

    if (!token) {
      return res.status(401).json({ message: 'You must be logged in to do that.' });
    }

    try {
      const decoded = jwt.verify(token, secret, { maxAge: expiration });

      // ✅ FIX: use full decoded payload
      req.user = decoded;

      next();
    } catch (err) {
      return res.status(401).json({ message: 'Invalid token.' });
    }
  },

  signToken: function ({ username, email, _id }) {
    // Remove `data` nesting here if not needed
    const payload = { username, _id };
    return jwt.sign(payload, secret, { expiresIn: expiration });
  },
};
