// checks the body BEFORE any database call
module.exports = function validateParcel(req, res, next) {
  const { destinationCity, weightKg, serviceType } = req.body || {};
  const errors = [];

  if (typeof destinationCity !== 'string' || !destinationCity.trim()) {
    errors.push('destinationCity is required');
  }
  if (typeof weightKg !== 'number') errors.push('weightKg must be a number');
  if (!['standard', 'express'].includes(serviceType)) {
    errors.push('serviceType must be standard or express');
  }

  if (errors.length) {
    return res.status(400).json({ success: false, message: errors.join(', ') });
  }
  next();
};
