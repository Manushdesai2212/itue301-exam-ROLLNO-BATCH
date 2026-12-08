const router = require('express').Router();
const Hub = require('../models/Hub');
const cache = require('../utils/cache');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');

const KEY = 'hubs:all';

router.get('/', async (req, res) => {
  const cached = cache.get(KEY);
  if (cached) {
    res.set('X-Cache', 'HIT');
    return res.json({ success: true, hubs: cached });
  }
  const hubs = await Hub.find().lean(); // lean = plain objects
  cache.set(KEY, hubs);
  res.set('X-Cache', 'MISS');
  res.json({ success: true, hubs });
});

router.patch('/:id', authGuard, authorize('agent'), async (req, res) => {
  const hub = await Hub.findById(req.params.id);
  if (!hub) return res.status(404).json({ success: false, message: 'Hub not found' });

  hub.isOperational = !hub.isOperational;
  await hub.save();
  cache.del(KEY); // remove old data so the next GET reads MongoDB
  res.json({ success: true, hub });
});

module.exports = router;
