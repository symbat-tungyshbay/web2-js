const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const requireFields = (fields) => (req, res, next) => {
  const body = req.body || {};
  const invalid = fields.filter(
    (field) => typeof body[field] !== 'string' || body[field].trim() === ''
  );

  if (invalid.length) {
    return res.status(400).json({ error: `Missing or invalid fields: ${invalid.join(', ')}` });
  }
  if (fields.includes('email') && !EMAIL.test(body.email.trim())) {
    return res.status(400).json({ error: 'Invalid email format' });
  }
  next();
};

module.exports = {
  validateProfile: requireFields(['name', 'email', 'title', 'biography']),
  validateSkill: requireFields(['name', 'level']),
};
