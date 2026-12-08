const NodeCache = require('node-cache');

module.exports = new NodeCache({ stdTTL: 60 }); // entries expire after 60 seconds
