require('dotenv').config();
const mongoose = require('mongoose');
const Hub = require('./models/Hub');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Hub.deleteMany({});
  await Hub.insertMany([
    { name: 'Anand Hub', city: 'Anand', pincode: '388001' },
    { name: 'Vadodara Hub', city: 'Vadodara', pincode: '390001' },
    { name: 'Nadiad Hub', city: 'Nadiad', pincode: '387001', isOperational: false },
  ]);
  console.log('3 hubs added');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
