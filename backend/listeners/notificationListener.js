const parcelEvents = require('../events/parcelEvents');

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

parcelEvents.on('parcel-booked', async ({ trackingId, destinationCity, email }) => {
  try {
    console.log(`[NOTIFY] start ${new Date().toISOString()} ${trackingId}`);
    await delay(2000); // pretend the SMS takes 2 seconds
    console.log(`[NOTIFY] done  ${new Date().toISOString()} SMS to ${email}: parcel ${trackingId} to ${destinationCity} booked`);
  } catch (err) {
    console.error('[NOTIFY] error:', err.message); // never crashes the server
  }
});
