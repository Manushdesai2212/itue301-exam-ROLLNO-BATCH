const router = require('express').Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Customer = require('../models/Customer');

router.post('/register', async (req, res) => {
  const { name, email, password, phone } = req.body || {}; // role is deliberately ignored
  const hash = password ? await bcrypt.hash(password, 10) : undefined;
  const customer = await Customer.create({ name, email, password: hash, phone });

  res.status(201).json({
    success: true,
    customer: { id: customer._id, name: customer.name, email: customer.email, role: customer.role },
  });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ success: false, message: 'Email and password are required' });
  }

  const customer = await Customer.findOne({ email: email.toLowerCase() }).select('+password');
  if (!customer || !(await bcrypt.compare(password, customer.password))) {
    return res.status(401).json({ success: false, message: 'Wrong email or password' });
  }

  const token = jwt.sign({ id: customer._id, role: customer.role }, process.env.JWT_SECRET, {
    expiresIn: '1h',
  });
  res.json({
    success: true,
    token,
    role: customer.role,
    customer: { id: customer._id, name: customer.name, email: customer.email },
  });
});

module.exports = router;
