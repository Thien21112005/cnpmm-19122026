const centerInfo = require('../data/center.data');

function getCenterInfo(_req, res) {
  return res.status(200).json({
    success: true,
    data: centerInfo,
  });
}

module.exports = {
  getCenterInfo,
};
