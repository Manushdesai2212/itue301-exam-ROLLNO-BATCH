const router = require('express').Router();
const Parcel = require('../models/Parcel');
const Hub = require('../models/Hub');
const Customer = require('../models/Customer');
const parcelEvents = require('../events/parcelEvents');
const calculateCharge = require('../utils/charge');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateParcel = require('../middleware/validateParcel');

const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];
const fail = (res, status, message) => res.status(status).json({ success: false, message });

router.post('/', authGuard, authorize('customer'), validateParcel, async (req, res) => {
  const { originHubId, destinationCity, weightKg, serviceType } = req.body;

  const hub = await Hub.findById(originHubId);
  if (!hub || !hub.isOperational) return fail(res, 400, 'Origin hub does not exist or is not operational');

  const parcel = await Parcel.create({
    trackingId: `SP${Date.now()}${Math.floor(100 + Math.random() * 900)}`,
    customerId: req.user.id, // taken from the token, not from the client
    originHubId,
    destinationCity,
    weightKg,
    serviceType,
    charge: calculateCharge(weightKg, serviceType), // client charge is ignored
  });

  const customer = await Customer.findById(req.user.id);
  // emit() only starts the listener; the async listener does not delay the response
  parcelEvents.emit('parcel-booked', {
    trackingId: parcel.trackingId,
    destinationCity: parcel.destinationCity,
    email: customer?.email,
  });

  res.status(201).json({ success: true, parcel });
});

router.get('/my', authGuard, authorize('customer'), async (req, res) => {
  const parcels = await Parcel.find({ customerId: req.user.id })
    .sort({ createdAt: -1 })
    .populate('originHubId', 'name city');
  res.json({ success: true, parcels });
});

router.patch('/:id/cancel', authGuard, async (req, res) => {
  const parcel = await Parcel.findById(req.params.id);
  if (!parcel) return fail(res, 404, 'Parcel not found');
  if (parcel.customerId.toString() !== req.user.id) return fail(res, 403, 'This is not your parcel');
  if (parcel.status !== 'booked') return fail(res, 400, 'Only booked parcels can be cancelled');

  parcel.status = 'cancelled';
  await parcel.save();
  res.json({ success: true, parcel });
});

router.patch('/:id/status', authGuard, authorize('agent'), async (req, res) => {
  const parcel = await Parcel.findById(req.params.id);
  if (!parcel) return fail(res, 404, 'Parcel not found');

  const current = FLOW.indexOf(parcel.status);
  const next = FLOW.indexOf(req.body?.status);
  // only one step forward is allowed (a cancelled parcel cannot move)
  if (current === -1 || next !== current + 1) {
    return fail(res, 400, `Cannot move from ${parcel.status} to ${req.body?.status}`);
  }

  parcel.status = req.body.status;
  await parcel.save();
  res.json({ success: true, parcel });
});

module.exports = router;
